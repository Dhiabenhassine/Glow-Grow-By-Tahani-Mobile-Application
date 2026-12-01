import { useState } from 'react';
import { Linking, Pressable, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { Image } from 'expo-image';
import { router } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useLanguage } from '../context/LanguageContext';
import { COMMERCIAL_REGISTRATION, WEBSITE_URL } from '../config';
import { Screen } from '../components/ui';
import { BODY, DARK, Newsletter, PageBanner, SectionHead, SkewButton, WebFooter, Y, useFont } from '../components/web';
import { SERVICE_IMAGES } from '../i18n/services';

// Built like the website "About Us" page (UserFront/src/pages/AboutUs.js + components/FitnessGoal.js +
// elements/FitnessTraining.js): banner, START NOW!, about text with Mission / Vision tabs, two image
// boxes, the alternating training blocks, the commercial registration, newsletter and footer.
const TABS = {
  // key = tab label
  'Our Mission':
    'Our mission is to empower every member to live a healthier, stronger, and more confident life. We believe in personalized guidance, a positive environment, and continuous support to help you reach your full potential—both inside and outside the gym.',
  'Our Vision':
    'Our vision is to be the community’s most trusted fitness hub where everyone, regardless of experience or background, feels inspired, supported, and driven to achieve their goals through consistent effort and professional coaching.',
};

// The training blocks (website FitnessTraining), in the phone order: info, image, info, image...
const TRAINING = [
  { sub: 'BODY SHAPE', title: 'MOTIVATION', text: 'Join our community of motivated individuals who support each other in achieving their fitness dreams.', dark: true, detail: 'motivation', image: SERVICE_IMAGES.motivation.small },
  { sub: 'RELAX PROGRAM', title: 'FAT LOSS', text: 'We teach you sustainable habits that last a lifetime.', dark: false, detail: 'fatloss', image: SERVICE_IMAGES.fatloss.small },
  { sub: 'CARDIO WORKFLOW', title: 'PERSONAL COACHING', text: 'Get personalized support, accountability, and expert advice.', dark: true, detail: 'coach', image: SERVICE_IMAGES.workout.small },
  { sub: 'POWER-PRO', title: 'WEIGHT GAIN', text: 'Our approach ensures you gain quality muscle mass, not just empty calories.', dark: false, detail: 'gain', image: SERVICE_IMAGES.coach.small },
];

function ImageBox({ source, icon, label, side }) {
  const font = useFont();
  const { dir } = useLanguage();
  // website: first box is pushed to the start, second to the end, with a label overlapping the photo
  const pad = side === 'start' ? { paddingRight: 50 } : { paddingLeft: 50 };
  return (
    <View style={[styles.imageBox, pad]}>
      <Image source={source} style={styles.boxImage} contentFit="cover" />
      <View style={[styles.infoBox, side === 'start' ? { left: 20 } : { right: 20 }]}>
        <View style={styles.infoSkew} />
        <View style={[styles.infoAccent, side === 'start' ? { left: -6 } : { right: -6 }]} />
        <View style={{ flexDirection: dir.row, alignItems: 'center', gap: 8 }}>
          <MaterialCommunityIcons name={icon} size={20} color={Y} />
          <Text style={[styles.infoText, font(500)]}>{label}</Text>
        </View>
      </View>
    </View>
  );
}

export default function About() {
  const { t, dir } = useLanguage();
  const font = useFont();
  const { width } = useWindowDimensions();
  const [tab, setTab] = useState('Our Mission');
  const txt = { textAlign: dir.textAlign, writingDirection: dir.writingDirection };
  const certW = width - 32;

  return (
    <Screen edges={['bottom']} contentStyle={{ padding: 0, paddingBottom: 0 }} style={{ backgroundColor: '#fff' }}>
      <PageBanner title={t('About Us')} />

      {/* ───── About + Mission / Vision ───── */}
      <View style={styles.section}>
        <SkewButton
          title={t('START NOW!')}
          variant="black"
          textColor="#c9cc02"
          onPress={() => router.navigate('/programs')}
          style={{ alignSelf: 'stretch', marginBottom: 30 }}
        />
        <SectionHead sub={t('ABOUT US')} title={t('We Help You Reach Your')} highlight={t('Fitness Goals')} subColor="#9b8a4f" />
        <Text style={[styles.p, font(400), { color: '#000' }, txt]}>
          {t(
            'We’re an independent gym committed to working with you to achieve real, lasting results. Whether your goal is to lose weight, tone up, build muscle, or improve your overall fitness, we’ll create a customized plan that fits your needs and keeps you motivated.',
          )}
        </Text>

        {/* tabs */}
        <View style={[styles.tabs, { flexDirection: dir.row, alignSelf: dir.alignStart }]} accessibilityRole="tablist">
          {Object.keys(TABS).map((k) => {
            const active = tab === k;
            return (
              <Pressable
                key={k}
                onPress={() => setTab(k)}
                accessibilityRole="tab"
                accessibilityState={{ selected: active }}
                style={[styles.tab, active && { backgroundColor: '#fff' }]}
              >
                <Text style={[styles.tabText, font(500), { color: active ? '#000' : '#fff' }]}>{t(k)}</Text>
              </Pressable>
            );
          })}
        </View>
        <Text style={[styles.p, font(400), { marginTop: 18 }, txt]}>{t(TABS[tab])}</Text>

        <ImageBox
          source={require('../../assets/images/about-video.jpg')}
          icon="play-circle-outline"
          label={t('High-Quality Training Videos')}
          side="start"
        />
        <ImageBox
          source={require('../../assets/images/about-trainers.jpg')}
          icon="run"
          label={t('Professional Trainers')}
          side="end"
        />
      </View>

      {/* ───── Training blocks ───── */}
      {TRAINING.map((b) => (
        <View key={b.title}>
          <View style={[styles.dzInfo, { backgroundColor: b.dark ? DARK : Y }]}>
            <Text style={[styles.dzSub, font(400), { color: b.dark ? Y : '#fff' }, txt]}>{t(b.sub)}</Text>
            <Text style={[styles.dzTitle, font(600), txt]}>{t(b.title)}</Text>
            <Text style={[styles.dzText, font(400), { color: b.dark ? '#fff' : '#222' }, txt]}>{t(b.text)}</Text>
            <SkewButton
              title={t('Read More')}
              variant={b.dark ? 'black' : 'dark'}
              onPress={() => router.push({ pathname: '/services-details', params: { service: b.detail } })}
              style={{ alignSelf: 'stretch' }}
            />
          </View>
          <Image source={b.image} style={{ width: '100%', height: Math.round(width * 0.56) }} contentFit="cover" />
        </View>
      ))}

      {/* ───── Commercial registration ───── */}
      <View style={styles.section}>
        <SectionHead
          center
          sub={t('Officially Registered')}
          title={t('Commercial')}
          highlight={t('Registration')}
          subColor={BODY}
        />
        <Text style={[styles.p, font(400), { textAlign: 'center' }]}>
          {t('Glow & Grow by Tahani is a business registered with the Saudi Ministry of Commerce.')}
        </Text>
        <Pressable
          onPress={() => Linking.openURL(`${WEBSITE_URL}/about-us`).catch(() => {})}
          accessibilityRole="imagebutton"
          accessibilityLabel={t('Commercial registration certificate, Ministry of Commerce, Saudi Arabia - unified number 7042490933')}
          style={styles.certCard}
        >
          <Image
            source={require('../../assets/images/commercial-registration.jpg')}
            style={{ width: certW - 24, height: ((certW - 24) * 931) / 1290 }}
            contentFit="contain"
          />
        </Pressable>
        <Text style={[styles.p, font(400), { textAlign: 'center', color: '#555', marginTop: 12 }]}>
          {`${t('Unified national number:')} `}
          <Text style={font(700)}>{COMMERCIAL_REGISTRATION}</Text>
        </Text>
      </View>

      <View style={[styles.section, { paddingTop: 10 }]}>
        <Newsletter />
      </View>
      <WebFooter />
    </Screen>
  );
}

const styles = StyleSheet.create({
  section: { paddingHorizontal: 16, paddingVertical: 40 },
  p: { fontSize: 15, lineHeight: 24, color: BODY },

  tabs: { marginTop: 24, backgroundColor: '#b79c05', transform: [{ skewX: '-10deg' }], padding: 4 },
  tab: { paddingHorizontal: 16, paddingVertical: 9 },
  tabText: { fontSize: 14, transform: [{ skewX: '10deg' }] },

  imageBox: { marginTop: 30, height: 200 },
  boxImage: { flex: 1, borderWidth: 5, borderColor: '#fff' },
  infoBox: { position: 'absolute', bottom: -18, paddingVertical: 12, paddingHorizontal: 18 },
  infoSkew: { ...StyleSheet.absoluteFillObject, backgroundColor: '#fff', transform: [{ skewX: '-10deg' }], shadowColor: '#000', shadowOpacity: 0.12, shadowRadius: 10, shadowOffset: { width: 0, height: 4 }, elevation: 4 },
  infoAccent: { position: 'absolute', top: 0, bottom: 0, width: 6, backgroundColor: Y, transform: [{ skewX: '-10deg' }] },
  infoText: { fontSize: 15, color: BODY },

  dzInfo: { padding: 30, gap: 8 },
  dzSub: { fontSize: 14, letterSpacing: 1 },
  dzTitle: { fontSize: 20, color: '#fff' },
  dzText: { fontSize: 15, lineHeight: 24, marginBottom: 14 },

  certCard: { alignSelf: 'center', backgroundColor: '#fff', padding: 12, marginTop: 10, shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 20, shadowOffset: { width: 0, height: 8 }, elevation: 5 },
});
