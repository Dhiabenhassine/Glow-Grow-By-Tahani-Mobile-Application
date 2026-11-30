import { useEffect, useState } from 'react';
import { FlatList, RefreshControl, StyleSheet, View } from 'react-native';
import { router, Stack, useLocalSearchParams } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useLanguage } from '../../context/LanguageContext';
import { useApi } from '../../lib/useApi';
import { api, asList, idOf } from '../../lib/api';
import { Button, Card, Empty, ErrorState, Loading, Row, T } from '../../components/ui';
import { colors, radius, spacing } from '../../theme';

export default function CourseLessons() {
  const { id, title, packId } = useLocalSearchParams();
  const { t, dir } = useLanguage();

  // Only subscribers of the pack may open its lessons (checked again here, not just on the pack screen).
  const [access, setAccess] = useState({ packId: null, allowed: false });
  useEffect(() => {
    if (!packId) return undefined;
    let alive = true;
    api(`/courses/packs/${packId}/subscription-status`, { auth: true })
      .then((r) => alive && setAccess({ packId, allowed: !!r?.hasActiveSubscription }))
      .catch(() => alive && setAccess({ packId, allowed: false }));
    return () => {
      alive = false;
    };
  }, [packId]);
  // null = still checking; no packId = no access
  const allowed = !packId ? false : access.packId === packId ? access.allowed : null;

  const { data, error, loading, refreshing, reload, refresh } = useApi(allowed ? `/courses/${id}/lessons` : null);
  const lessons = asList(data, 'lessons').slice().sort((a, b) => (a.position ?? 0) - (b.position ?? 0));

  if (allowed === null || (allowed && loading)) return <Loading />;
  if (allowed === false) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', padding: spacing.xl }}>
        <Empty icon="lock-closed-outline" message={t('Subscribe to this pack to watch its courses.')} />
        <Button title={t('Back to Packages')} variant="outline" onPress={() => router.back()} />
      </View>
    );
  }
  if (error) return <ErrorState message={error.message} onRetry={reload} />;

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }} edges={['bottom']}>
      <Stack.Screen options={{ title: title || t('Course Lessons') }} />
      <FlatList
        data={lessons}
        keyExtractor={(l) => String(idOf(l))}
        contentContainerStyle={{ padding: spacing.lg }}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={refresh} tintColor={colors.primary} />}
        ListHeaderComponent={
          <T variant="small" style={{ marginBottom: spacing.md }}>
            {`${lessons.length} ${lessons.length === 1 ? t('lesson') : t('lessons')} ${t('available')}`}
          </T>
        }
        ListEmptyComponent={<Empty message={t('No lessons available for this course.')} />}
        renderItem={({ item, index }) => (
          <Card
            onPress={() =>
              router.push({
                pathname: '/lesson',
                params: { url: item.video_url, title: item.title, content: item.content ?? '' },
              })
            }
            accessibilityLabel={`${index + 1}. ${item.title}`}
          >
            <Row>
              <View style={styles.number}>
                <T center style={{ fontWeight: '800' }}>{String(index + 1)}</T>
              </View>
              <View style={{ flex: 1, marginHorizontal: spacing.md }}>
                <T style={{ fontWeight: '700' }}>{item.title}</T>
                {item.content ? (
                  <T variant="small" numberOfLines={2}>
                    {item.content}
                  </T>
                ) : null}
              </View>
              <Ionicons name={item.video_url ? 'play-circle' : dir.chevron} size={30} color={colors.primary} />
            </Row>
          </Card>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  number: {
    width: 40,
    height: 40,
    borderRadius: radius.pill,
    backgroundColor: colors.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
