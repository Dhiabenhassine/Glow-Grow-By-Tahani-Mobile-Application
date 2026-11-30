import { Pressable, StyleSheet, View, useWindowDimensions } from 'react-native';
import { Image } from 'expo-image';
import { Ionicons } from '@expo/vector-icons';
import { useLanguage } from '../context/LanguageContext';
import { COMMERCIAL_REGISTRATION } from '../config';
import { openWebsite } from '../lib/checkout';
import { Card, Row, Screen, SectionTitle, T } from '../components/ui';
import { colors, radius, spacing } from '../theme';

const BLOCKS = [
  {
    icon: 'flag',
    title: 'Our Mission',
    text: 'Our mission is to empower every member to live a healthier, stronger, and more confident life. We believe in personalized guidance, a positive environment, and continuous support to help you reach your full potential—both inside and outside the gym.',
  },
  {
    icon: 'eye',
    title: 'Our Vision',
    text: 'Our vision is to be the community’s most trusted fitness hub where everyone, regardless of experience or background, feels inspired, supported, and driven to achieve their goals through consistent effort and professional coaching.',
  },
];

export default function About() {
  const { t } = useLanguage();
  const { width } = useWindowDimensions();
  const certW = width - spacing.lg * 2;

  return (
    <Screen>
      <SectionTitle label={t('ABOUT US')} title={t('We Help You Reach Your')} highlight={t('Fitness Goals')} />
      <T style={{ color: colors.muted }}>
        {t(
          'We’re an independent gym committed to working with you to achieve real, lasting results. Whether your goal is to lose weight, tone up, build muscle, or improve your overall fitness, we’ll create a customized plan that fits your needs and keeps you motivated.'
        )}
      </T>

      <View style={{ marginTop: spacing.xl }}>
        {BLOCKS.map((b) => (
          <Card key={b.title}>
            <Row style={{ alignItems: 'flex-start' }}>
              <View style={styles.icon}>
                <Ionicons name={b.icon} size={20} color={colors.black} />
              </View>
              <View style={{ flex: 1, marginHorizontal: spacing.md }}>
                <T variant="h3">{t(b.title)}</T>
                <T variant="small" style={{ marginTop: 4 }}>{t(b.text)}</T>
              </View>
            </Row>
          </Card>
        ))}
      </View>

      {/* Commercial registration (same certificate as the website About Us page) */}
      <View style={{ marginTop: spacing.xl }}>
        <SectionTitle label={t('Officially Registered')} title={t('Commercial')} highlight={t('Registration')} />
        <T variant="small" style={{ marginBottom: spacing.md }}>
          {t('Glow & Grow by Tahani is a business registered with the Saudi Ministry of Commerce.')}
        </T>
        <Pressable
          onPress={() => openWebsite('/about-us')}
          accessibilityRole="imagebutton"
          accessibilityLabel={t(
            'Commercial registration certificate, Ministry of Commerce, Saudi Arabia - unified number 7042490933'
          )}
        >
          <Image
            source={require('../../assets/images/commercial-registration.jpg')}
            style={[styles.cert, { width: certW, height: (certW * 931) / 1290 }]}
            contentFit="contain"
          />
        </Pressable>
        <T center variant="small" style={{ marginTop: spacing.sm }}>
          {`${t('Unified national number:')} ${COMMERCIAL_REGISTRATION}`}
        </T>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  icon: {
    width: 38,
    height: 38,
    borderRadius: radius.md,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cert: { borderRadius: radius.md, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.white },
});
