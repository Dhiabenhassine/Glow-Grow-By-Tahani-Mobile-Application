// In-app payment with Moyasar for a course pack or a healthy package.
//   1. choose a plan (prices come from the server)
//   2. the server saves a pending purchase and returns the Moyasar settings (createPurchase)
//   3. Moyasar's form charges the card / Apple Pay, with 3-D Secure (MoyasarForm)
//   4. the server checks the payment with Moyasar and turns the subscription on (capturePayment)
import { useState } from 'react';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { router, Stack, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import { useApi } from '../lib/useApi';
import { formatPrice, formatSar, planPrices } from '../lib/api';
import { capturePayment, createPurchase } from '../lib/checkout';
import { MoyasarForm } from '../components/MoyasarForm';
import { Button, Card, ErrorState, Loading, Row, Screen, T } from '../components/ui';
import { colors, radius, spacing } from '../theme';

/** Plans as { key, label, sub, price, original } for both kinds of purchase. */
function usePlans(kind, id, t) {
  const pack = useApi(kind === 'pack' && id ? `/courses/packs/${id}` : null);
  const healthy = useApi(kind === 'healthy' ? '/courses/Packages/healthy-packages-price' : null);
  if (kind === 'healthy') {
    const p = healthy.data?.pricePlans || {};
    const o = healthy.data?.pricePlansOriginal || {};
    const plans = [
      { key: 'monthly', label: t('1 Month') },
      { key: 'quarterly', label: t('3 Months') },
    ]
      .filter((x) => p[x.key] != null)
      .map((x) => ({ ...x, price: formatSar(p[x.key]), original: o[x.key] > p[x.key] ? formatSar(o[x.key]) : null }));
    return { ...healthy, plans, name: null };
  }
  const plans = (pack.data?.plans || []).map((plan) => {
    const { final, original, discounted } = planPrices(plan);
    return {
      key: plan.label,
      label: t(plan.label),
      sub: plan.duration_days ? `${plan.duration_days} ${t('days')}` : null,
      price: formatPrice(final),
      original: discounted ? formatPrice(original) : null,
    };
  });
  return { ...pack, plans, name: pack.data?.name };
}

export default function Checkout() {
  const { kind = 'pack', id, title } = useLocalSearchParams();
  const { t, language, dir } = useLanguage();
  const { isLoggedIn } = useAuth();
  const { plans, name, loading, error, reload } = usePlans(kind, id, t);

  const [plan, setPlan] = useState(null);
  // step: choose -> starting -> pay -> confirming -> done
  const [step, setStep] = useState('choose');
  const [purchase, setPurchase] = useState(null); // { purchaseId, checkout }
  const [message, setMessage] = useState(null);
  const [formKey, setFormKey] = useState(0);

  const selected = plan ?? plans[0]?.key ?? null;
  const heading = name || title || (kind === 'healthy' ? t('Healthy Package') : t('Package Details'));

  const start = async () => {
    if (!selected) return;
    setMessage(null);
    setStep('starting');
    try {
      const res = await createPurchase(kind, id, selected);
      if (!res?.checkout?.publishable_api_key || !res?.purchaseId) throw new Error(t('Payment failed. Please try again.'));
      setPurchase(res);
      setFormKey((k) => k + 1);
      setStep('pay');
    } catch (e) {
      setMessage(e.message || t('Payment failed. Please try again.'));
      setStep('choose');
    }
  };

  const onPaid = async (paymentId) => {
    setStep('confirming');
    setMessage(null);
    // The payment went through at Moyasar; the server checks it before activating the subscription.
    // A network error here does not lose the payment: retrying confirms the same payment again.
    for (let attempt = 0; attempt < 3; attempt++) {
      try {
        await capturePayment(kind, purchase.purchaseId, paymentId);
        setStep('done');
        return;
      } catch (e) {
        if (e.status === 402 || e.status === 400 || e.status === 409 || attempt === 2) {
          setMessage(
            e.status === 402
              ? t('Payment failed. Please try again.')
              : `${e.message || t('Payment failed. Please try again.')}\n${t('If you were charged, contact us and we will activate your subscription.')}`
          );
          setStep('choose');
          return;
        }
        await new Promise((r) => setTimeout(r, 1500));
      }
    }
  };

  const onFailed = (msg) => {
    setMessage(msg);
    // A failed attempt needs a new purchase (the server replaces the old pending one).
    setPurchase(null);
    setStep('choose');
  };

  if (!isLoggedIn) {
    return (
      <View style={styles.center}>
        <T center style={{ marginBottom: spacing.lg }}>{t('Please login to continue')}</T>
        <Button title={t('Login')} icon="log-in" onPress={() => router.push('/login')} />
      </View>
    );
  }
  if (loading) return <Loading />;
  if (error) return <ErrorState message={error.message} onRetry={reload} />;

  if (step === 'done') {
    return (
      <View style={styles.center}>
        <Stack.Screen options={{ title: t('Secure payment'), headerBackVisible: false, gestureEnabled: false }} />
        <Ionicons name="checkmark-circle" size={72} color={colors.success} />
        <T variant="h2" center style={{ marginTop: spacing.md }}>{t('Payment successful!')}</T>
        <T center style={{ marginTop: spacing.sm, color: colors.muted }}>{t('Your subscription is now active.')}</T>
        <Button title={t('Continue')} style={{ marginTop: spacing.xl, alignSelf: 'stretch' }} onPress={() => router.back()} />
      </View>
    );
  }

  if (step === 'confirming') {
    return (
      <>
        <Stack.Screen options={{ title: t('Secure payment'), headerBackVisible: false, gestureEnabled: false }} />
        <Loading label={t('Confirming your payment...')} />
      </>
    );
  }

  const chosen = plans.find((p) => p.key === selected);

  return (
    <Screen>
      <Stack.Screen options={{ title: t('Secure payment') }} />
      <T variant="label">{kind === 'healthy' ? t('Healthy Package') : t('Package')}</T>
      <T variant="h2">{heading}</T>

      {step === 'pay' && purchase ? (
        <View style={{ marginTop: spacing.lg }}>
          <Card>
            <Row style={{ justifyContent: 'space-between' }}>
              <T style={{ fontWeight: '700', flex: 1 }}>{chosen?.label}</T>
              <Text style={styles.price}>{formatPrice(purchase.checkout.amount)}</Text>
            </Row>
          </Card>
          <View style={{ marginTop: spacing.md }}>
            <MoyasarForm
              key={formKey}
              checkout={purchase.checkout}
              language={language}
              onPaid={onPaid}
              onFailed={onFailed}
            />
          </View>
          <Button
            title={t('Change plan')}
            variant="outline"
            style={{ marginTop: spacing.lg }}
            onPress={() => {
              setPurchase(null);
              setStep('choose');
            }}
          />
        </View>
      ) : (
        <View style={{ marginTop: spacing.lg }}>
          <T variant="h3" style={{ marginBottom: spacing.md }}>{t('Choose your plan')}</T>
          {plans.length === 0 ? <T variant="small">{t('No plans available.')}</T> : null}
          {plans.map((p) => {
            const isSel = p.key === selected;
            return (
              <Pressable
                key={p.key}
                onPress={() => setPlan(p.key)}
                accessibilityRole="radio"
                accessibilityState={{ checked: isSel }}
                accessibilityLabel={`${p.label} ${p.price}`}
                style={[styles.plan, isSel && styles.planSelected, { flexDirection: dir.row }]}
              >
                <Ionicons name={isSel ? 'radio-button-on' : 'radio-button-off'} size={22} color={isSel ? colors.primary : colors.muted} />
                <View style={{ flex: 1, marginHorizontal: spacing.md }}>
                  <T style={{ fontWeight: '700' }}>{p.label}</T>
                  {p.sub ? <T variant="small">{p.sub}</T> : null}
                </View>
                <View style={{ alignItems: dir.row === 'row' ? 'flex-end' : 'flex-start' }}>
                  {p.original ? <Text style={styles.oldPrice}>{p.original}</Text> : null}
                  <Text style={styles.price}>{p.price}</Text>
                </View>
              </Pressable>
            );
          })}

          {message ? (
            <Card style={styles.error}>
              <T style={{ color: colors.danger }} accessibilityRole="alert">{message}</T>
            </Card>
          ) : null}

          {Platform.OS === 'web' ? (
            <MoyasarForm />
          ) : (
            <Button
              title={t('Continue to payment')}
              icon="card"
              loading={step === 'starting'}
              disabled={!selected}
              style={{ marginTop: spacing.md }}
              onPress={start}
            />
          )}
        </View>
      )}

      <Row style={{ justifyContent: 'center', marginTop: spacing.lg }}>
        <Ionicons name="lock-closed" size={14} color={colors.muted} />
        <T variant="small" style={{ marginHorizontal: 6 }}>{t('Payments are processed securely by Moyasar.')}</T>
      </Row>
    </Screen>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: spacing.xl, backgroundColor: colors.background },
  plan: {
    alignItems: 'center',
    padding: spacing.lg,
    marginBottom: spacing.md,
    borderRadius: radius.md,
    borderWidth: 1.5,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  planSelected: { borderColor: colors.primary, backgroundColor: '#fffbe0' },
  price: { fontSize: 20, fontWeight: '800', color: colors.text },
  oldPrice: { fontSize: 13, color: colors.muted, textDecorationLine: 'line-through' },
  error: { borderWidth: 1.5, borderColor: colors.danger, marginTop: spacing.sm },
});
