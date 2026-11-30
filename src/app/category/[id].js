import { FlatList, RefreshControl, View } from 'react-native';
import { router, Stack, useLocalSearchParams } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLanguage } from '../../context/LanguageContext';
import { useApi } from '../../lib/useApi';
import { asList, formatPrice, idOf, planPrices } from '../../lib/api';
import { Badge, Card, Empty, ErrorState, Loading, Row, T } from '../../components/ui';
import { colors, spacing } from '../../theme';

export default function CategoryPacks() {
  const { id, name } = useLocalSearchParams();
  const { t } = useLanguage();
  const { data, error, loading, refreshing, reload, refresh } = useApi(id ? `/courses/categories/${id}/packs` : null);
  const packs = asList(data, 'packs');

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }} edges={['bottom']}>
      <Stack.Screen options={{ title: name || t('Packages') }} />
      {loading ? (
        <Loading />
      ) : error ? (
        <ErrorState message={error.message} onRetry={reload} />
      ) : (
        <FlatList
          data={packs}
          keyExtractor={(p) => String(idOf(p))}
          contentContainerStyle={{ padding: spacing.lg }}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={refresh} tintColor={colors.primary} />}
          ListEmptyComponent={<Empty message={t('No packs found for this category.')} />}
          renderItem={({ item }) => {
            const plans = item.plans || [];
            const cheapest = plans.reduce((m, p) => {
              const { final } = planPrices(p);
              return m == null || final < m ? final : m;
            }, null);
            return (
              <Card
                onPress={() =>
                  router.push({ pathname: '/pack/[id]', params: { id: idOf(item), categoryId: id } })
                }
                accessibilityLabel={item.name}
              >
                {item.promotion ? (
                  <View style={{ marginBottom: spacing.sm }}>
                    <Badge text={t('🎉 New Promotion !')} />
                  </View>
                ) : null}
                <T variant="h3">{item.name}</T>
                {item.description ? (
                  <T variant="small" style={{ marginTop: 4 }} numberOfLines={3}>
                    {item.description}
                  </T>
                ) : null}
                <Row style={{ justifyContent: 'space-between', marginTop: spacing.md }}>
                  <T style={{ fontWeight: '700' }}>
                    {cheapest != null ? `${t('From')} ${formatPrice(cheapest)}` : ''}
                  </T>
                  <T style={{ color: colors.primary, fontWeight: '700' }}>{t('View Details')}</T>
                </Row>
              </Card>
            );
          }}
        />
      )}
    </SafeAreaView>
  );
}
