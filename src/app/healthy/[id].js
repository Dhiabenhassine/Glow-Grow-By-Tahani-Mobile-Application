import { useCallback, useRef } from 'react';
import { RefreshControl, ScrollView, StyleSheet, View, useWindowDimensions } from 'react-native';
import { Image } from 'expo-image';
import { router, Stack, useFocusEffect, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useLanguage } from '../../context/LanguageContext';
import { useApi } from '../../lib/useApi';
import { openHealthyCheckout } from '../../lib/checkout';
import { HealthyPrices } from '../../components/HealthyPrices';
import { Button, Card, ErrorState, Loading, Row, Screen, T } from '../../components/ui';
import { colors, radius, spacing } from '../../theme';

export default function HealthyPackageDetails() {
  const { id, name } = useLocalSearchParams();
  const { t } = useLanguage();
  const { width } = useWindowDimensions();
  const { data, error, loading, refreshing, reload, refresh } = useApi(
    id ? `/courses/Packages/healthy-packages/${id}` : null,
    { auth: true }
  );

  // Re-check after returning from the payment screen (skip the first focus: useApi already loaded)
  const firstFocus = useRef(true);
  useFocusEffect(
    useCallback(() => {
      if (firstFocus.current) {
        firstFocus.current = false;
        return;
      }
      refresh();
    }, [refresh])
  );

  if (loading) return <Loading />;
  if (error?.status === 401) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', padding: spacing.xl }}>
        <T center style={{ marginBottom: spacing.lg }}>{t('Please login to view package details')}</T>
        <Button title={t('Login')} icon="log-in" onPress={() => router.push('/login')} />
      </View>
    );
  }
  if (error?.status === 403) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', padding: spacing.xl }}>
        <T center style={{ marginBottom: spacing.lg, color: colors.danger }}>
          {t('Your subscription has expired or been canceled')}
        </T>
        <Button title={t('Subscribe Now')} onPress={() => openHealthyCheckout(id, name)} />
      </View>
    );
  }
  if (error) return <ErrorState message={error.message} onRetry={reload} />;

  const pkg = data?.package;
  if (!pkg) return <ErrorState message={t('Package not found')} />;
  const images = (pkg.images || []).slice().sort((a, b) => (a.position ?? 0) - (b.position ?? 0));

  return (
    <Screen
      contentStyle={{ padding: 0 }}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={refresh} tintColor={colors.primary} />}
    >
      <Stack.Screen options={{ title: pkg.name || name }} />
      {images.length ? (
        <ScrollView horizontal pagingEnabled showsHorizontalScrollIndicator={false}>
          {images.map((img) => (
            <Image
              key={img.url}
              source={{ uri: img.url }}
              style={{ width, height: width * 0.7 }}
              contentFit="cover"
              accessibilityLabel={img.caption || pkg.name}
            />
          ))}
        </ScrollView>
      ) : null}

      <View style={{ padding: spacing.lg }}>
        <T variant="h2">{pkg.name}</T>
        {pkg.description ? <T style={{ marginTop: spacing.sm, color: colors.muted }}>{pkg.description}</T> : null}
        {pkg.duration_days ? (
          <T variant="small" style={{ marginTop: spacing.sm }}>{`${t('Duration:')} ${pkg.duration_days} ${t('days')}`}</T>
        ) : null}

        {data.hasSubscription ? (
          <Card style={[styles.active]}>
            <Row>
              <Ionicons name="checkmark-circle" size={22} color={colors.success} />
              <T style={{ marginHorizontal: spacing.sm, fontWeight: '700', flex: 1 }}>
                {t('✓ Active Subscription')}
                {data.subscription?.current_period_end
                  ? `  ·  ${t('Active until:')} ${new Date(data.subscription.current_period_end).toLocaleDateString()}`
                  : ''}
              </T>
            </Row>
          </Card>
        ) : (
          <Card style={{ marginTop: spacing.lg }}>
            <HealthyPrices pricePlans={data.pricePlans} pricePlansOriginal={data.pricePlansOriginal} />
            <Button title={t('Subscribe Now')} icon="card" style={{ marginTop: spacing.md }} onPress={() => openHealthyCheckout(id, pkg.name)} />
            <T variant="small" center style={{ marginTop: spacing.sm }}>
              {t('Payments are processed securely by Moyasar.')}
            </T>
          </Card>
        )}

        <T variant="h3" style={{ marginTop: spacing.xl, marginBottom: spacing.md }}>{t('Package Features')}</T>
        {(pkg.features || []).length === 0 ? (
          <T variant="small">{t('No features available for this package.')}</T>
        ) : (
          pkg.features.map((f, i) => (
            <Card key={`${f.title}-${i}`}>
              <Row style={{ alignItems: 'flex-start' }}>
                <View style={styles.tick}>
                  <Ionicons name="checkmark" size={16} color={colors.black} />
                </View>
                <View style={{ flex: 1, marginHorizontal: spacing.md }}>
                  <T style={{ fontWeight: '700' }}>{f.title}</T>
                  {f.details ? <T variant="small" style={{ marginTop: 2 }}>{f.details}</T> : null}
                </View>
              </Row>
            </Card>
          ))
        )}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  active: { marginTop: spacing.lg, borderWidth: 1.5, borderColor: colors.success },
  tick: {
    width: 26,
    height: 26,
    borderRadius: radius.pill,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
