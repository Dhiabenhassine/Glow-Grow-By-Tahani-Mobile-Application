import { useState } from 'react';
import { Linking, Pressable, StyleSheet, Text, TextInput, View, useWindowDimensions } from 'react-native';
import { Image } from 'expo-image';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useLanguage } from '../../context/LanguageContext';
import { LanguageSwitch, Screen } from '../../components/ui';
import { CONTACT } from '../../config';

// Home page built like the website home (UserFront/src/pages/Home2.js), section by section:
// banner, counters, about, our services, quote, expertise, newsletter, footer.
// Colours and font are the website's (yellow theme "color_2", Poppins).
const Y = '#FFE100'; // website --primary
const DARK = '#232323'; // website --secondary
const BODY = '#666666';

const COUNTERS = [
  { value: '22', title: 'Certificate', title2: 'Trainers' },
  { value: '12', title: 'Years', title2: 'Experience' },
  { value: '47', title: 'Local', title2: 'Clients' },
];
const ABOUT_LIST = [
  'Personal Training',
  'Body Building',
  'Progress Training',
  'Nutrition System',
  'HIT Workout',
  'Corrective Exercices',
  'Tailored Workout',
  'Body Toning',
];
const SERVICES = [
  {
    icon: 'run-fast',
    title: 'Cardio',
    description:
      'Boost your heart health and endurance with our high-intensity cardio programs designed to burn calories and improve stamina.',
  },
  {
    icon: 'weight-lifter',
    title: 'Chest',
    description:
      'Build a powerful chest with targeted exercises that strengthen your pectoral muscles and improve upper body definition.',
  },
  {
    icon: 'arm-flex',
    title: 'Muscles',
    description:
      'Develop lean muscle mass through progressive resistance training that transforms your physique and increases strength.',
  },
  {
    icon: 'dumbbell',
    title: 'Shoulder',
    description:
      'Sculpt strong, defined shoulders with specialized workouts that enhance mobility and create a balanced upper body.',
  },
  {
    icon: 'run',
    title: 'Full Body',
    description:
      'Experience comprehensive fitness with full-body workouts that target every muscle group for total transformation.',
  },
];
const PROGRESS = ['SPECIFIC PREPARATION', 'NUTRITION SKILLS', 'FULL BODY TRANSFORMATION'];

/** Poppins like the website; Arabic uses the system font (Poppins has no Arabic letters). */
function useFont() {
  const { isRtl } = useLanguage();
  return (weight = 400, italic = false) => {
    if (isRtl) return { fontWeight: String(weight) };
    const name = { 400: 'Regular', 500: 'Medium', 600: 'SemiBold', 700: 'Bold', 800: 'ExtraBold' }[weight];
    return { fontFamily: `Poppins_${weight}${name}${italic ? '_Italic' : ''}` };
  };
}

/** Slanted button like the website's "btn-skew". */
function SkewButton({ title, onPress, variant = 'primary', style }) {
  const font = useFont();
  const bg = variant === 'primary' ? Y : DARK;
  const fg = variant === 'primary' ? '#000' : '#fff';
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={title}
      style={({ pressed }) => [{ alignSelf: 'flex-start', opacity: pressed ? 0.85 : 1 }, style]}
    >
      <View style={[styles.skew, { backgroundColor: bg }]}>
        <Text style={[styles.skewText, font(500), { color: fg }]}>{title}</Text>
      </View>
    </Pressable>
  );
}

/** "Take The <Action>": first part dark, second part yellow, like the website section titles. */
function SectionHead({ sub, title, highlight, center, light }) {
  const font = useFont();
  const { dir } = useLanguage();
  const align = center ? 'center' : dir.textAlign;
  return (
    <View style={{ marginBottom: 14 }}>
      {sub ? <Text style={[styles.sub, font(400), { textAlign: align }]}>{sub}</Text> : null}
      <Text style={[styles.title, font(700), { textAlign: align, color: light ? '#fff' : DARK }]}>
        {title} <Text style={{ color: Y }}>{highlight}</Text>
      </Text>
    </View>
  );
}

export default function Home() {
  const { t, dir, isRtl } = useLanguage();
  const font = useFont();
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const [email, setEmail] = useState('');

  const heroH = Math.min(560, Math.max(440, width * 1.25));
  const txt = (extra) => [{ textAlign: dir.textAlign, writingDirection: dir.writingDirection }, extra];

  const subscribe = () => {
    const body = email.trim() ? `${t('Your Email Address')}: ${email.trim()}` : '';
    Linking.openURL(
      `mailto:${CONTACT.email}?subject=${encodeURIComponent(t('Subscribe To Our Newsletter'))}&body=${encodeURIComponent(body)}`,
    ).catch(() => {});
  };

  return (
    <Screen edges={[]} contentStyle={{ padding: 0, paddingBottom: 0 }} style={{ backgroundColor: '#fff' }}>
      {/* ───── Banner ───── */}
      <View style={[styles.hero, { height: heroH + insets.top, paddingTop: insets.top }]}>
        <Image source={require('../../../assets/images/hero-bg.png')} style={StyleSheet.absoluteFill} contentFit="cover" />

        {/* white header bar, like the website header */}
        <View style={[styles.header, { flexDirection: dir.row }]}>
          <Image
            source={require('../../../assets/images/logo-header.png')}
            style={styles.headerLogo}
            contentFit="contain"
            accessibilityLabel="Glow & Grow by Tahani"
          />
          <LanguageSwitch />
        </View>

        {/* big faded "FITNESS" behind everything */}
        <Text style={[styles.dataText, font(800), { top: insets.top + heroH * 0.22, fontSize: Math.floor((width - 32) / 5.4) }]}>
          FITNESS
        </Text>
        <Text style={[styles.heroWord, font(800, true), { top: insets.top + heroH * 0.3, left: 20 }]} numberOfLines={1}>
          {t('KEEP')}
        </Text>
        <Text
          style={[styles.heroWord, font(800, true), { top: insets.top + heroH * 0.64, right: 12, textAlign: 'right' }]}
          numberOfLines={1}
        >
          {t('TRAINING')}
        </Text>
        {/* the photo sits on top of the headline, like the website */}
        <Image
          source={require('../../../assets/images/tahani.png')}
          style={[styles.heroPhoto, { height: heroH * 0.86 }]}
          contentFit="contain"
          contentPosition="bottom"
          accessibilityLabel={t('Coach Tahani')}
        />
      </View>

      {/* ───── Counters ───── */}
      <View style={[styles.counters, { flexDirection: dir.row }]}>
        {COUNTERS.map((c) => (
          <View key={c.title} style={{ flex: 1, alignItems: 'center' }}>
            <Text style={[styles.counterValue, font(700)]}>{c.value}</Text>
            <Text style={[styles.counterLabel, font(400)]}>{`${t(c.title)}\n${t(c.title2)}`}</Text>
          </View>
        ))}
      </View>

      {/* ───── About ───── */}
      <View style={styles.section}>
        <View style={[styles.aboutImages, { flexDirection: dir.row }]}>
          <View style={styles.aboutImg1}>
            <Image source={require('../../../assets/images/about-1.webp')} style={StyleSheet.absoluteFill} contentFit="cover" />
            <View style={[styles.tag, isRtl ? { left: 0 } : { right: 0 }]}>
              <Text style={[styles.tagNum, font(800)]}>1 2</Text>
              <Text style={[styles.tagText, font(600)]}>{t('year experience')}</Text>
            </View>
          </View>
          <View style={styles.aboutImg2}>
            <Image source={require('../../../assets/images/about-2.jpg')} style={StyleSheet.absoluteFill} contentFit="cover" />
          </View>
        </View>

        <SectionHead sub={t('WAKE UP IT’S TIME')} title={t('Take The')} highlight={t('Action')} />
        <Text style={[styles.lead, font(400, true), ...txt()]}>{t('Start your training with our Professional Trainers')}</Text>
        <Text style={[styles.p, font(400), ...txt()]}>
          {t(
            'Wake up your inner athlete and take control of your training. Whether you’re building strength, improving endurance, or learning new skills, our expert trainers will guide you every step of the way. It’s time to move, focus, and transform.',
          )}
        </Text>

        <View style={[styles.list, isRtl ? styles.listRtl : styles.listLtr]}>
          {ABOUT_LIST.map((item) => (
            <View key={item} style={[styles.listRow, { flexDirection: dir.row }]}>
              <Ionicons name="checkmark" size={20} color={Y} />
              <Text style={[styles.listText, font(400, true), ...txt()]}>{t(item)}</Text>
            </View>
          ))}
        </View>

        <SkewButton title={t('Get Started')} onPress={() => router.push('/about')} style={{ alignSelf: dir.alignStart }} />
      </View>

      {/* ───── Our services ───── */}
      <View style={[styles.section, { backgroundColor: '#fbfbfb' }]}>
        <SectionHead sub={t('Our Services')} title={t('Virtual')} highlight={t('Training')} />
        <Text style={[styles.p, font(400), { color: '#222' }, ...txt()]}>
          {t(
            'Transform your fitness journey with our expert-led virtual training programs. Get personalized workouts, professional guidance, and achieve your goals from anywhere with our comprehensive online training services.',
          )}
        </Text>

        {SERVICES.map((s, i) => (
          <View key={s.title} style={styles.serviceCard}>
            {i > 0 ? <View style={[styles.corner, isRtl ? styles.cornerRtl : styles.cornerLtr]} /> : null}
            <View style={{ flexDirection: dir.row, alignItems: 'center', marginBottom: 14 }}>
              <MaterialCommunityIcons name={s.icon} size={34} color={Y} />
              <Text style={[styles.serviceTitle, font(500), { marginHorizontal: 14 }]}>{t(s.title)}</Text>
            </View>
            <Text style={[styles.p, font(400), { marginBottom: 14 }, ...txt()]}>{t(s.description)}</Text>
            <Pressable
              onPress={() => router.navigate('/programs')}
              accessibilityRole="link"
              style={{ flexDirection: dir.row, alignItems: 'center' }}
            >
              <Text style={[styles.readMore, font(700)]}>{t('Read More')}</Text>
              <Ionicons name={isRtl ? 'arrow-back' : 'arrow-forward'} size={16} color={Y} style={{ marginHorizontal: 4 }} />
            </Pressable>
          </View>
        ))}
      </View>

      {/* ───── Trainer + quote ───── */}
      <View style={{ backgroundColor: '#fbfbfb' }}>
        <Image
          source={require('../../../assets/images/trainer.png')}
          style={{ width: '100%', height: Math.min(560, width * 1.15) }}
          contentFit="contain"
          contentPosition="bottom"
          accessibilityLabel={t('Coach Tahani')}
        />
      </View>
      <View style={styles.quote}>
        <Text style={[styles.quoteText, font(700)]}>
          {t("It's Not")}
          {'\n'}
          <Text style={{ color: Y }}>{t('Fitness')}</Text> {t("it's Life")}
        </Text>
      </View>

      {/* ───── Expertise ───── */}
      <View style={styles.section}>
        <SectionHead title={t('My Fields Of')} highlight={t('Expertise')} />
        <Text style={[styles.pBig, font(400), ...txt()]}>{t('Discover the power of consistent training and mindful movement.')}</Text>
        <Text style={[styles.pBig, font(400), ...txt()]}>
          {t('Every session brings you one step closer to your healthiest, strongest self.')}
        </Text>
        <SkewButton
          title={t('About Us')}
          variant="dark"
          onPress={() => router.push('/about')}
          style={{ alignSelf: 'stretch', marginBottom: 24 }}
        />

        <View style={styles.progressBox}>
          {PROGRESS.map((p) => (
            <View key={p} style={{ marginBottom: 14 }}>
              <Text style={[styles.progressTitle, font(600), ...txt()]}>{t(p)}</Text>
              <View style={styles.progressBar} />
            </View>
          ))}
        </View>
      </View>

      {/* ───── Newsletter ───── */}
      <View style={[styles.section, { paddingTop: 0 }]}>
        <View style={styles.newsletter}>
          <Text style={[styles.newsTitle, font(700)]}>{t('Subscribe To Our Newsletter')}</Text>
          <Text style={[styles.newsText, font(400)]}>{t('It is a long established fact that a reader will distracted.')}</Text>
          <View style={styles.newsInputWrap}>
            <TextInput
              value={email}
              onChangeText={setEmail}
              placeholder={t('Your Email Address')}
              placeholderTextColor="#777"
              keyboardType="email-address"
              autoCapitalize="none"
              autoComplete="email"
              accessibilityLabel={t('Your Email Address')}
              style={[styles.newsInput, font(400), { textAlign: dir.textAlign }]}
            />
          </View>
          <SkewButton title={t('Subscribe Now')} variant="dark" onPress={subscribe} style={{ alignSelf: 'stretch' }} />
        </View>
      </View>

      {/* ───── Footer ───── */}
      <View style={styles.footer}>
        <Image
          source={require('../../../assets/images/logo-footer.png')}
          style={styles.footerLogo}
          contentFit="contain"
          accessibilityLabel="Glow & Grow by Tahani"
        />
        <Text style={[styles.footerText, font(400)]}>
          {t('A Wonderful Serenity Has Taken Possession Of My Entire Soul, Like These.')}
        </Text>
        <Text style={[styles.footerHead, font(600)]}>{t('Our Socials')}</Text>
        <View style={{ flexDirection: 'row', gap: 26, marginBottom: 30 }}>
          <Pressable style={styles.social} onPress={() => Linking.openURL(CONTACT.facebook)} accessibilityLabel="Facebook">
            <Ionicons name="logo-facebook" size={18} color="#000" />
          </Pressable>
          <Pressable style={styles.social} onPress={() => Linking.openURL(CONTACT.instagram)} accessibilityLabel="Instagram">
            <Ionicons name="logo-instagram" size={18} color="#000" />
          </Pressable>
        </View>
        <Text style={[styles.footerHead, font(600), { fontSize: 22, marginBottom: 6 }]}>{t('Locations')}</Text>
        <View style={styles.footerLine} />
        <Text style={[styles.footerHead, font(600), { marginTop: 10 }]}>{t('Riyadh, Saudi Arabia')}</Text>
        <View style={styles.copyright}>
          <Text style={[styles.footerText, font(400), { marginBottom: 0 }]}>
            {`${t('Copyright ©')} ${new Date().getFullYear()} ${t('. All rights reserved.')}`}
          </Text>
        </View>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  // banner
  hero: { backgroundColor: Y, overflow: 'hidden' },
  header: {
    zIndex: 5,
    marginHorizontal: 8,
    marginTop: 8,
    backgroundColor: '#fff',
    borderRadius: 4,
    paddingHorizontal: 12,
    paddingVertical: 10,
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerLogo: { width: 132, height: 38 },
  dataText: {
    position: 'absolute',
    left: 24,
    right: 24,
    zIndex: 0,
    textAlign: 'center',
    color: 'rgba(255,255,255,0.2)',
  },
  heroWord: { position: 'absolute', zIndex: 1, fontSize: 44, color: '#fff', letterSpacing: 1 },
  heroPhoto: { position: 'absolute', bottom: 0, left: 0, right: 0, zIndex: 2 },

  // counters
  counters: {
    marginHorizontal: 16,
    marginTop: -20,
    paddingVertical: 34,
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 8 },
    elevation: 6,
    zIndex: 3,
  },
  counterValue: { fontSize: 42, color: Y, lineHeight: 52 },
  counterLabel: { fontSize: 15, lineHeight: 22, color: DARK, textAlign: 'center', marginTop: 4 },

  // generic
  section: { paddingHorizontal: 16, paddingVertical: 40 },
  sub: { fontSize: 17, color: '#555', textTransform: 'uppercase', marginBottom: 2 },
  title: { fontSize: 32, lineHeight: 40, color: DARK },
  lead: { fontSize: 16, lineHeight: 26, color: '#111', letterSpacing: 0.6, marginBottom: 16 },
  p: { fontSize: 15, lineHeight: 25, color: BODY, marginBottom: 20 },
  pBig: { fontSize: 16, lineHeight: 26, color: '#222', marginBottom: 18 },
  skew: { transform: [{ skewX: '-15deg' }], paddingHorizontal: 34, paddingVertical: 14, alignItems: 'center' },
  skewText: { fontSize: 15, transform: [{ skewX: '15deg' }] },

  // about
  aboutImages: { justifyContent: 'space-between', marginBottom: 34, height: 280 },
  aboutImg1: { width: '48%', height: 210, overflow: 'hidden', backgroundColor: '#ddd' },
  aboutImg2: { width: '48%', height: 230, marginTop: 50, overflow: 'hidden', backgroundColor: '#ddd' },
  tag: { position: 'absolute', bottom: 0, backgroundColor: Y, paddingHorizontal: 12, paddingVertical: 8, alignItems: 'center' },
  tagNum: { fontSize: 36, lineHeight: 40, color: '#fff' },
  tagText: { fontSize: 10, color: '#fff', textTransform: 'uppercase', letterSpacing: 1 },
  list: { backgroundColor: '#fffbe6', paddingVertical: 18, paddingHorizontal: 22, marginBottom: 30 },
  listLtr: { borderLeftWidth: 5, borderLeftColor: Y },
  listRtl: { borderRightWidth: 5, borderRightColor: Y },
  listRow: { alignItems: 'center', paddingVertical: 5, gap: 12 },
  listText: { fontSize: 17, color: '#222', flexShrink: 1 },

  // services
  serviceCard: {
    backgroundColor: '#fff',
    paddingHorizontal: 30,
    paddingVertical: 28,
    marginBottom: 30,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 6 },
    elevation: 3,
    overflow: 'hidden',
  },
  corner: { position: 'absolute', top: 0, width: 0, height: 0, borderTopWidth: 22, borderTopColor: Y },
  cornerLtr: { right: 0, borderLeftWidth: 22, borderLeftColor: 'transparent' },
  cornerRtl: { left: 0, borderRightWidth: 22, borderRightColor: 'transparent' },
  serviceTitle: { fontSize: 22, color: DARK },
  readMore: { fontSize: 15, color: Y, textTransform: 'uppercase', letterSpacing: 1 },

  // quote
  quote: { paddingVertical: 26, paddingHorizontal: 16, backgroundColor: '#3a3622' },
  quoteText: { fontSize: 38, lineHeight: 50, color: '#fff', textAlign: 'center' },

  // expertise
  progressBox: { backgroundColor: DARK, paddingHorizontal: 24, paddingTop: 26, paddingBottom: 16 },
  progressTitle: { fontSize: 15, color: '#fff', marginBottom: 4 },
  progressBar: { height: 8, backgroundColor: Y, transform: [{ skewX: '-20deg' }] },

  // newsletter
  newsletter: { backgroundColor: Y, paddingHorizontal: 28, paddingVertical: 34, gap: 14 },
  newsTitle: { fontSize: 26, lineHeight: 32, color: '#fff', textAlign: 'center' },
  newsText: { fontSize: 14, lineHeight: 22, color: '#fff', textAlign: 'center', marginBottom: 8 },
  newsInputWrap: { backgroundColor: '#fff', transform: [{ skewX: '-15deg' }] },
  newsInput: { transform: [{ skewX: '15deg' }], minHeight: 50, paddingHorizontal: 22, fontSize: 15, color: '#222' },

  // footer
  footer: { backgroundColor: DARK, alignItems: 'center', paddingTop: 44, paddingHorizontal: 24 },
  footerLogo: { width: 208, height: 60, marginBottom: 22 },
  footerText: { fontSize: 15, lineHeight: 24, color: '#aaa', textAlign: 'center', marginBottom: 34 },
  footerHead: { fontSize: 17, color: '#fff', marginBottom: 14, textAlign: 'center' },
  social: { width: 32, height: 32, backgroundColor: Y, alignItems: 'center', justifyContent: 'center' },
  footerLine: { width: 70, height: 4, backgroundColor: Y, transform: [{ skewX: '-20deg' }] },
  copyright: {
    alignSelf: 'stretch',
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.1)',
    marginTop: 40,
    paddingVertical: 24,
  },
});
