import { ScrollView, StyleSheet, View, useWindowDimensions } from 'react-native';
import { Stack, useLocalSearchParams } from 'expo-router';
import { useVideoPlayer, VideoView } from 'expo-video';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLanguage } from '../context/LanguageContext';
import { Empty, T } from '../components/ui';
import { colors, spacing } from '../theme';

export default function Lesson() {
  const { url, title, content } = useLocalSearchParams();
  const { t } = useLanguage();
  const { width } = useWindowDimensions();

  // expo-video (SDK 58): player + native view with controls and fullscreen.
  const player = useVideoPlayer(url ? { uri: String(url) } : null, (p) => {
    p.play();
  });

  return (
    <SafeAreaView style={styles.root} edges={['bottom']}>
      <Stack.Screen options={{ title: title || t('Lessons') }} />
      {url ? (
        <VideoView
          player={player}
          style={{ width, height: (width * 9) / 16, backgroundColor: colors.black }}
          nativeControls
          fullscreenOptions={{ enable: true }}
          contentFit="contain"
          accessibilityLabel={title}
        />
      ) : (
        <View style={{ height: 200 }}>
          <Empty icon="videocam-off-outline" message={t('This lesson has no video yet.')} />
        </View>
      )}
      <ScrollView contentContainerStyle={{ padding: spacing.lg }}>
        <T variant="h2" style={{ color: colors.white }}>{title}</T>
        {content ? <T style={{ color: '#d7d7d7', marginTop: spacing.sm }}>{content}</T> : null}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.dark },
});
