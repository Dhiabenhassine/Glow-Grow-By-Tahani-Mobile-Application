import { useState } from 'react';
import { Pressable, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { Image } from 'expo-image';
import { router } from 'expo-router';
import { useLanguage } from '../context/LanguageContext';
import { Screen } from '../components/ui';
import { BODY, Newsletter, PageBanner, SkewButton, WebFooter, Y, useFont } from '../components/web';
import { LABELS, SERVICES, SERVICE_ICONS } from '../i18n/services';

// Built like the website "Services" page (UserFront/src/pages/Services.js): six service cards on a
// slanted background; the selected card turns yellow (on the website: the hovered one).

const PAGE_BG = '#fff';
const SLANT = Math.tan((5 * Math.PI) / 180); // the website slants the card background by 5deg

/**
 * Slanted card background. Drawn with a plain rectangle and two page-coloured corner triangles
 * (top-left and bottom-right) instead of a skewY transform, which Android does not draw.
 */
function SlantedBg({ color, width }) {
  const h = Math.round(width * SLANT);
  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
      <View style={[StyleSheet.absoluteFill, { backgroundColor: color }]} />
      <View
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: 0,
          height: 0,
          borderTopWidth: h,
          borderTopColor: PAGE_BG,
          borderRightWidth: width,
          borderRightColor: 'transparent',
        }}
      />
      <View
        style={{
          position: 'absolute',
          bottom: 0,
          right: 0,
          width: 0,
          height: 0,
          borderBottomWidth: h,
          borderBottomColor: PAGE_BG,
          borderLeftWidth: width,
          borderLeftColor: 'transparent',
        }}
      />
    </View>
  );
}
export default function Services() {
  const { t, language, dir } = useLanguage();
  const font = useFont();
  const { width } = useWindowDimensions();
  const cardW = width - 32; // section padding 16 on each side
  const [active, setActive] = useState(0);
  const items = SERVICES[language] ?? SERVICES.en;
  const labels = LABELS[language] ?? LABELS.en;
  const txt = { textAlign: dir.textAlign, writingDirection: dir.writingDirection };

  return (
    <Screen edges={['bottom']} contentStyle={{ padding: 0, paddingBottom: 0 }} style={{ backgroundColor: '#fff' }}>
      <PageBanner title={labels.services} />

      <View style={styles.section}>
        {items.map((s, i) => {
          const on = active === i;
          return (
            <View key={s.title} style={styles.card}>
              <SlantedBg color={on ? Y : '#fffae5'} width={cardW} />
              <Pressable
                onPress={() => setActive(i)}
                accessibilityRole="button"
                accessibilityState={{ selected: on }}
                accessibilityLabel={s.title}
              >
                <Image source={SERVICE_ICONS[i]} style={[styles.icon, { alignSelf: dir.alignStart }]} contentFit="contain" />
                <Text style={[styles.title, font(600), { color: on ? '#fff' : '#222' }, txt]}>{s.title}</Text>
                <Text style={[styles.text, font(400), { color: on ? '#fff' : BODY }, txt]}>{s.description}</Text>
              </Pressable>
              <SkewButton
                title={t('Read More')}
                variant="black"
                onPress={() => router.push({ pathname: '/services-details', params: { service: s.detail } })}
                style={{ alignSelf: 'stretch' }}
                textColor={on ? '#000' : undefined}
                background={on ? '#fff' : undefined}
              />
            </View>
          );
        })}
      </View>

      <View style={[styles.section, { paddingTop: 0 }]}>
        <Newsletter />
      </View>
      <WebFooter />
    </Screen>
  );
}

const styles = StyleSheet.create({
  section: { paddingHorizontal: 16, paddingVertical: 40 },
  card: { paddingHorizontal: 25, paddingVertical: 50, marginBottom: 10 },
  icon: { width: 45, height: 45, marginBottom: 30 },
  title: { fontSize: 20, marginBottom: 10 },
  text: { fontSize: 15, lineHeight: 24, marginBottom: 25 },
});
