import { FlatList, RefreshControl, StyleSheet, View, useWindowDimensions } from 'react-native';
import { Image } from 'expo-image';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLanguage } from '../../context/LanguageContext';
import { useApi } from '../../lib/useApi';
import { asList, idOf } from '../../lib/api';
import { Card, Empty, ErrorState, Loading, T } from '../../components/ui';
import { colors, radius, spacing } from '../../theme';

export default function Programs() {
  const { t } = useLanguage();
  const { width } = useWindowDimensions();
  const { data, error, loading, refreshing, reload, refresh } = useApi('/courses/categories');
  const categories = asList(data, 'categories');
  const columns = width >= 700 ? 3 : 2;
  const cardW = (width - spacing.lg * 2 - spacing.md * (columns - 1)) / columns;

  if (loading) return <Loading />;
  if (error) return <ErrorState message={error.message} onRetry={reload} />;

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }} edges={['bottom']}>
      <FlatList
        data={categories}
        key={columns}
        numColumns={columns}
        keyExtractor={(c) => String(idOf(c))}
        contentContainerStyle={{ padding: spacing.lg }}
        columnWrapperStyle={{ gap: spacing.md }}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={refresh} tintColor={colors.primary} />}
        ListHeaderComponent={<T variant="h2" style={{ marginBottom: spacing.lg }}>{t('Categories')}</T>}
        ListEmptyComponent={<Empty message={t('No packages available at the moment.')} />}
        renderItem={({ item }) => (
          <Card
            style={[styles.card, { width: cardW }]}
            onPress={() => router.push({ pathname: '/category/[id]', params: { id: idOf(item), name: item.name } })}
            accessibilityLabel={item.name}
          >
            <Image
              source={item.image_url ? { uri: item.image_url } : require('../../../assets/images/logo.png')}
              style={[styles.image, { height: cardW * 1.25 }]}
              contentFit={item.image_url ? 'cover' : 'contain'}
              transition={200}
            />
            <View style={{ padding: spacing.md }}>
              <T variant="h3" numberOfLines={2} style={{ fontSize: 15 }}>
                {item.name}
              </T>
              <T variant="small" style={{ color: colors.primary, marginTop: 4, fontWeight: '700' }}>
                {t('View Details')}
              </T>
            </View>
          </Card>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  card: { padding: 0, overflow: 'hidden' },
  image: { width: '100%', backgroundColor: '#efefef', borderTopLeftRadius: radius.lg, borderTopRightRadius: radius.lg },
});
