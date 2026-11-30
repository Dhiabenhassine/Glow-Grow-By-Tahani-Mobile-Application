import { useCallback, useState } from 'react';
import { Alert, RefreshControl, StyleSheet, Text, View } from 'react-native';
import { router, Stack, useFocusEffect, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useLanguage } from '../../context/LanguageContext';
import { useAuth } from '../../context/AuthContext';
import { useApi } from '../../lib/useApi';
import { api, formatPrice, idOf, planPrices } from '../../lib/api';
import { openPackCheckout } from '../../lib/checkout';
import { Badge, Button, Card, ErrorState, Loading, Row, Screen, T } from '../../components/ui';
import { colors, radius, spacing } from '../../theme';

export default function PackDetails() {
  const { id, categoryId } = useLocalSearchParams();
  const { t, dir } = useLanguage();
  const { isLoggedIn } = useAuth();
  const { data: pack, error, loading, refreshing, reload, refresh } = useApi(id ? `/courses/packs/${id}` : null);

  // Subscription check, same endpoint as the website (CategoryDetails.js)
  const [access, setAccess] = useState({ checked: false, active: false, expired: false, until: null });
  const checkAccess = useCallback(async () => {
    if (!isLoggedIn || !id) {
      setAccess({ checked: true, active: false, expired: false, until: null });
      return;
    }
    try {
      const res = await api(`/courses/packs/${id}/subscription-status`, { auth: true });
      setAccess({
        checked: true,
        active: !!res?.hasActiveSubscription,
        expired: false,
        until: res?.subscription?.current_period_end ?? null,
      });
    } catch (e) {
      setAccess({ checked: true, active: false, expired: e.status === 403, until: null });
    }
  }, [id, isLoggedIn]);

  // Runs when the screen opens and again when coming back from the website checkout or login
  useFocusEffect(
    useCallback(() => {
      checkAccess();
    }, [checkAccess])
  );

  const buy = () => {
    if (!isLoggedIn) {
      router.push('/login');
      return;
    }
    openPackCheckout(categoryId || pack?.category_id, id);
  };

  const openCourse = (course) => {
    if (!access.active) {
      Alert.alert(t('Subscription required'), t('Subscribe to this pack to watch its courses.'), [
        { text: t('Cancel'), style: 'cancel' },
        { text: t('Purchase Now'), onPress: buy },
      ]);
      return;
    }
    router.push({ pathname: '/course/[id]', params: { id: idOf(course), title: course.title, packId: id } });
  };

  if (loading) return <Loading label={t('Loading package...')} />;
  if (error) return <ErrorState message={error.message} onRetry={reload} />;
  if (!pack) return <ErrorState message={t('No pack found.')} />;

  const plans = pack.plans || [];
  const courses = pack.courses || [];

  return (
    <Screen refreshControl={<RefreshControl refreshing={refreshing} onRefresh={refresh} tintColor={colors.primary} />}>
      <Stack.Screen options={{ title: pack.name }} />

      {pack.category_name ? <T variant="label">{pack.category_name}</T> : null}
      <T variant="h2">{pack.name}</T>
      {pack.description ? <T style={{ marginTop: spacing.sm, color: colors.muted }}>{pack.description}</T> : null}

      {/* Access status */}
      {access.checked && access.active ? (
        <Card style={[styles.status, { borderColor: colors.success }]}>
          <Row>
            <Ionicons name="checkmark-circle" size={22} color={colors.success} />
            <T style={{ marginHorizontal: spacing.sm, fontWeight: '700', flex: 1 }}>
              {t('✓ Active Subscription')}
              {access.until ? `  ·  ${t('Active until:')} ${new Date(access.until).toLocaleDateString()}` : ''}
            </T>
          </Row>
        </Card>
      ) : access.expired ? (
        <Card style={[styles.status, { borderColor: colors.danger }]}>
          <T style={{ color: colors.danger, fontWeight: '700' }}>{t('Your subscription has expired or been canceled')}</T>
        </Card>
      ) : null}

      {/* Plans */}
      {!access.active ? (
        <View style={{ marginTop: spacing.lg }}>
          <T variant="h3" style={{ marginBottom: spacing.md }}>{t('Plans')}</T>
          {pack.promotion ? (
            <View style={{ marginBottom: spacing.md }}>
              <Badge text={`${t('Promotion Active!')} ${pack.promotion.value ?? ''}${pack.promotion.type === 'percentage' ? '%' : ''}`} />
            </View>
          ) : null}
          {plans.map((plan) => {
            const { final, original, discounted } = planPrices(plan);
            return (
              <Card key={plan._id || plan.label}>
                <Row style={{ justifyContent: 'space-between' }}>
                  <View style={{ flex: 1 }}>
                    <T variant="h3">{t(plan.label)}</T>
                    <T variant="small">{`${plan.duration_days} ${t('days')}`}</T>
                  </View>
                  <View style={{ alignItems: dir.row === 'row' ? 'flex-end' : 'flex-start' }}>
                    {discounted ? <Text style={styles.oldPrice}>{formatPrice(original)}</Text> : null}
                    <Text style={styles.price}>{formatPrice(final)}</Text>
                  </View>
                </Row>
              </Card>
            );
          })}
          <Button title={isLoggedIn ? t('Purchase Now') : t('Login')} icon={isLoggedIn ? 'card' : 'log-in'} onPress={buy} />
          <T variant="small" center style={{ marginTop: spacing.sm }}>
            {t('Payment is completed securely on our website.')}
          </T>
        </View>
      ) : null}

      {/* Courses */}
      <View style={{ marginTop: spacing.xl }}>
        <T variant="h3" style={{ marginBottom: spacing.md }}>{t('Courses')}</T>
        {courses.length === 0 ? (
          <T variant="small">{t('No courses available for this package.')}</T>
        ) : (
          courses.map((course) => (
            <Card key={idOf(course)} onPress={() => openCourse(course)} accessibilityLabel={course.title}>
              <Row>
                <View style={[styles.courseIcon, !access.active && { backgroundColor: '#e9e9e9' }]}>
                  <Ionicons name={access.active ? 'play' : 'lock-closed'} size={20} color={colors.black} />
                </View>
                <View style={{ flex: 1, marginHorizontal: spacing.md }}>
                  <T style={{ fontWeight: '700' }}>{course.title}</T>
                  {course.coach_name ? <T variant="small">{`${t('Coach:')} ${course.coach_name}`}</T> : null}
                </View>
                <Ionicons name={dir.chevron} size={20} color={colors.muted} />
              </Row>
            </Card>
          ))
        )}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  status: { marginTop: spacing.lg, borderWidth: 1.5 },
  price: { fontSize: 22, fontWeight: '800', color: colors.text },
  oldPrice: { fontSize: 14, color: colors.muted, textDecorationLine: 'line-through' },
  courseIcon: {
    width: 42,
    height: 42,
    borderRadius: radius.pill,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
