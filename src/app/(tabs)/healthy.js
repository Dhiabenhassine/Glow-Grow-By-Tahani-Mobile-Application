import { RefreshControl, StyleSheet, View } from 'react-native';
import { Image } from 'expo-image';
import { router } from 'expo-router';
import { useLanguage } from '../../context/LanguageContext';
import { useAuth } from '../../context/AuthContext';
import { useApi } from '../../lib/useApi';
import { asList, idOf } from '../../lib/api';
import { HealthyPrices } from '../../components/HealthyPrices';
import { Badge, Button, Card, Empty, ErrorState, Loading, Screen, T } from '../../components/ui';
import { colors, radius, spacing } from '../../theme';

export default function Healthy() {
  const { t } = useLanguage();
  const { isLoggedIn } = useAuth();
  const { data, error, loading, refreshing, reload, refresh } = useApi('/courses/Packages/healthy-packages');
  const packages = asList(data, 'packages');

  if (loading) return <Loading />;
  if (error) return <ErrorState message={error.message} onRetry={reload} />;

  const open = (pkg) => {
    if (!isLoggedIn) {
      router.push('/login');
      return;
    }
    router.push({ pathname: '/healthy/[id]', params: { id: idOf(pkg), name: pkg.name } });
  };

  return (
    <Screen refreshControl={<RefreshControl refreshing={refreshing} onRefresh={refresh} tintColor={colors.primary} />}>
      <T variant="label">{t('Healthy')}</T>
      <T variant="h2" style={{ marginBottom: spacing.md }}>{t('Healthy Package')}</T>

      {data?.promotion ? (
        <View style={{ marginBottom: spacing.md }}>
          <Badge text={`${t('NEW PROMOTION')} ${data.promotion.value ?? ''}${data.promotion.type === 'percentage' ? '%' : ''}`} />
        </View>
      ) : null}

      <Card style={{ marginBottom: spacing.lg }}>
        <HealthyPrices pricePlans={data?.pricePlans} pricePlansOriginal={data?.pricePlansOriginal} />
      </Card>

      {packages.length === 0 ? (
        <Empty message={t('No Healthy Packages available at the moment.')} />
      ) : (
        packages.map((pkg) => {
          const img = pkg.images?.slice().sort((a, b) => (a.position ?? 0) - (b.position ?? 0))[0]?.url;
          return (
            <Card key={idOf(pkg)} style={styles.card}>
              {img ? <Image source={{ uri: img }} style={styles.image} contentFit="cover" transition={200} /> : null}
              <View style={{ padding: spacing.lg }}>
                <T variant="h3">{pkg.name}</T>
                {pkg.description ? <T variant="small" style={{ marginTop: 4 }}>{pkg.description}</T> : null}
                {pkg.duration_days ? (
                  <T variant="small" style={{ marginTop: 4 }}>{`${t('Duration:')} ${pkg.duration_days} ${t('days')}`}</T>
                ) : null}
                <Button title={t('View Details')} style={{ marginTop: spacing.md }} onPress={() => open(pkg)} />
              </View>
            </Card>
          );
        })
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  card: { padding: 0, overflow: 'hidden' },
  image: { width: '100%', height: 180, borderTopLeftRadius: radius.lg, borderTopRightRadius: radius.lg },
});
