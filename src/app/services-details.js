import { useRef, useState } from 'react';
import { Linking, Pressable, ScrollView, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { Image } from 'expo-image';
import { router, useLocalSearchParams } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useLanguage } from '../context/LanguageContext';
import { CONTACT } from '../config';
import { BODY, DARK, Newsletter, PageBanner, SkewButton, WebFooter, Y, useFont } from '../components/web';
import { DETAILS, DETAIL_ORDER, LABELS, SERVICE_IMAGES } from '../i18n/services';

// Built like the website "Services Details" page (UserFront/src/pages/ServicesDetails.js):
// large image, title, texts, benefits list, call-to-action with a second image, then the dark
// services menu (tap to switch service) and the yellow "Do you need any help?" box.
export default function ServicesDetails() {
  const { t, language, dir } = useLanguage();
  const font = useFont();
  const { width } = useWindowDimensions();
  const params = useLocalSearchParams();
  const scroller = useRef(null);
  const [active, setActive] = useState(DETAIL_ORDER.includes(params.service) ? params.service : 'motivation');

  const content = (DETAILS[language] ?? DETAILS.en)[active];
  const menu = DETAILS[language] ?? DETAILS.en;
  const labels = LABELS[language] ?? LABELS.en;
  const txt = { textAlign: dir.textAlign, writingDirection: dir.writingDirection };
  const imgH = Math.round((width - 32) * 0.59);

  const choose = (key) => {
    setActive(key);
    scroller.current?.scrollTo({ y: 200, animated: true }); // back to the top of the content (under the banner)
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#fff' }} edges={['bottom']}>
      <ScrollView ref={scroller}>
        <PageBanner title={labels.details} />

        <View style={styles.section}>
          <Image source={SERVICE_IMAGES[active].large} style={{ width: '100%', height: imgH, marginBottom: 30 }} contentFit="cover" />

          <Text style={[styles.h2, font(700), txt]}>{content.title}</Text>
          <Text style={[styles.p, font(400), txt]}>{content.description}</Text>
          <Text style={[styles.p, font(400), { marginBottom: 40 }, txt]}>{content.detailText}</Text>

          <Text style={[styles.h4, font(600), txt]}>{content.sectionTitle}</Text>
          <View style={{ marginBottom: 20 }}>
            {content.benefits.map((b) => (
              <View key={b} style={[styles.benefit, { flexDirection: dir.row }]}>
                <Ionicons name="checkmark-circle" size={20} color={Y} style={{ marginTop: 2 }} />
                <Text style={[styles.p, font(400), styles.benefitText, txt]}>{b}</Text>
              </View>
            ))}
          </View>
          <Text style={[styles.p, font(400), { marginBottom: 40 }, txt]}>{content.additionalInfo}</Text>

          <Text style={[styles.h4, font(600), { marginBottom: 10 }, txt]}>{content.ctaTitle}</Text>
          <Text style={[styles.p, font(400), { marginBottom: 30 }, txt]}>{content.ctaText}</Text>
          <Image source={SERVICE_IMAGES[active].small} style={{ width: '100%', height: imgH, marginBottom: 40 }} contentFit="cover" />

          {/* services menu */}
          <View style={styles.menu} accessibilityRole="tablist">
            {DETAIL_ORDER.map((key) => {
              const on = key === active;
              return (
                <Pressable
                  key={key}
                  onPress={() => choose(key)}
                  accessibilityRole="tab"
                  accessibilityState={{ selected: on }}
                  style={styles.menuItem}
                >
                  {on ? <View style={styles.menuActive} /> : null}
                  <View style={{ flexDirection: dir.row, alignItems: 'center', justifyContent: 'space-between' }}>
                    <Text style={[styles.menuText, font(500), { color: on ? '#000' : '#fff' }, txt]}>{menu[key].menu}</Text>
                    <Ionicons name={dir.chevron} size={16} color={on ? '#000' : 'rgba(255,255,255,0.5)'} />
                  </View>
                </Pressable>
              );
            })}
            <View style={[styles.menuShape, dir.row === 'row' ? { left: 0 } : { right: 0 }]} />
          </View>

          {/* need help */}
          <View style={styles.help}>
            <MaterialCommunityIcons name="face-agent" size={90} color="#fff" style={{ marginBottom: 15 }} />
            <Text style={[styles.helpTitle, font(600)]}>{labels.help}</Text>
            <Pressable onPress={() => Linking.openURL(`tel:${CONTACT.phone}`)} accessibilityRole="link">
              <Text style={[styles.helpPhone, font(600)]}>+966-531379771</Text>
            </Pressable>
            <Pressable onPress={() => Linking.openURL(`mailto:${CONTACT.email}`)} accessibilityRole="link">
              <Text style={[styles.helpEmail, font(600)]}>{CONTACT.email}</Text>
            </Pressable>
            <SkewButton title={t('Contact Us')} variant="dark" background="#222" onPress={() => router.push('/contact')} style={{ alignSelf: 'stretch' }} />
          </View>
        </View>

        <View style={[styles.section, { paddingTop: 0 }]}>
          <Newsletter />
        </View>
        <WebFooter />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  section: { paddingHorizontal: 16, paddingVertical: 40 },
  h2: { fontSize: 30, lineHeight: 36, color: '#222', marginBottom: 15 },
  h4: { fontSize: 20, lineHeight: 24, color: '#222', marginBottom: 15 },
  p: { fontSize: 15, lineHeight: 24, color: BODY, marginBottom: 16 },
  benefit: { alignItems: 'flex-start', gap: 12, marginBottom: 10 },
  benefitText: { flex: 1, marginBottom: 0 },

  menu: { backgroundColor: DARK, padding: 40, paddingBottom: 70, marginBottom: 35, overflow: 'hidden' },
  menuItem: { paddingVertical: 12, paddingHorizontal: 14, marginBottom: 5 },
  menuActive: { ...StyleSheet.absoluteFillObject, backgroundColor: Y, transform: [{ skewX: '-10deg' }] },
  menuText: { fontSize: 16 },
  menuShape: { position: 'absolute', bottom: 0, width: 0, height: 0, borderBottomWidth: 40, borderBottomColor: Y, borderRightWidth: 220, borderRightColor: 'transparent' },

  help: { backgroundColor: Y, paddingTop: 50, paddingHorizontal: 45, paddingBottom: 45, alignItems: 'center' },
  helpTitle: { alignSelf: 'stretch', textAlign: 'center', fontSize: 20, color: '#fff', paddingBottom: 20, marginBottom: 10, borderBottomWidth: 1, borderBottomColor: 'rgba(255,255,255,0.5)' },
  helpPhone: { fontSize: 28, color: '#fff', marginBottom: 5 },
  helpEmail: { fontSize: 16, color: '#fff', marginBottom: 30 },
});
