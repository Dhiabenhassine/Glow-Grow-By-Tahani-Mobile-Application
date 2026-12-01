// Pieces shared by the screens built like the website (Home, Contact, Appointment):
// website colours, Poppins font, slanted "btn-skew" buttons, section titles, newsletter, footer.
import { useState } from 'react';
import { Linking, Pressable, StyleSheet, Text, TextInput, View, useWindowDimensions } from 'react-native';
import { Image } from 'expo-image';
import { Ionicons } from '@expo/vector-icons';
import { useLanguage } from '../context/LanguageContext';
import { CONTACT } from '../config';

export const Y = '#FFE100'; // website --primary (yellow theme "color_2")
export const DARK = '#232323'; // website --secondary
export const BODY = '#666666';

/** Poppins like the website; Arabic uses the system font (Poppins has no Arabic letters). */
export function useFont() {
  const { isRtl } = useLanguage();
  return (weight = 400, italic = false) => {
    if (isRtl) return { fontWeight: String(weight) };
    const name = { 400: 'Regular', 500: 'Medium', 600: 'SemiBold', 700: 'Bold', 800: 'ExtraBold' }[weight];
    return { fontFamily: `Poppins_${weight}${name}${italic ? '_Italic' : ''}` };
  };
}

/** Slanted button like the website's "btn-skew". variant: primary (yellow) | dark | black; background/textColor override it. */
export function SkewButton({ title, onPress, variant = 'primary', style, disabled, accessibilityLabel, background, textColor }) {
  const font = useFont();
  const bg = background ?? (variant === 'primary' ? Y : variant === 'black' ? '#000' : DARK);
  const fg = textColor ?? (variant === 'primary' ? '#000' : '#fff');
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel || title}
      accessibilityState={{ disabled: !!disabled }}
      style={({ pressed }) => [{ alignSelf: 'flex-start', opacity: disabled ? 0.6 : pressed ? 0.85 : 1 }, style]}
    >
      <View style={[styles.skew, { backgroundColor: bg }]}>
        <Text style={[styles.skewText, font(500), { color: fg }]}>{title}</Text>
      </View>
    </Pressable>
  );
}

/** "Take The <Action>": first part dark, second part highlighted, like the website section titles. */
export function SectionHead({ sub, title, highlight, center, titleColor = DARK, highlightColor = Y, subColor = '#555' }) {
  const font = useFont();
  const { dir } = useLanguage();
  const align = center ? 'center' : dir.textAlign;
  return (
    <View style={{ marginBottom: 14 }}>
      {sub ? <Text style={[styles.sub, font(400), { textAlign: align, color: subColor }]}>{sub}</Text> : null}
      <Text style={[styles.title, font(700), { textAlign: align, color: titleColor }]}>
        {title} <Text style={{ color: highlightColor }}>{highlight}</Text>
      </Text>
    </View>
  );
}

/** Yellow page banner with the faded "FITNESS" word and the page name on a black slanted label. */
export function PageBanner({ title }) {
  const font = useFont();
  const { width } = useWindowDimensions();
  return (
    <View style={styles.banner}>
      <Image source={require('../../assets/images/banner-bg.png')} style={StyleSheet.absoluteFill} contentFit="cover" />
      <Text style={[styles.bannerWord, font(800), { fontSize: Math.floor(width / 5.2) }]} numberOfLines={1}>
        FITNESS
      </Text>
      <View style={styles.crumb}>
        <Text style={[styles.crumbText, font(500)]} accessibilityRole="header">
          {title}
        </Text>
      </View>
    </View>
  );
}

/** Yellow "Subscribe To Our Newsletter" box. The website form sends nothing, so the app opens an email. */
export function Newsletter() {
  const { t, dir } = useLanguage();
  const font = useFont();
  const [email, setEmail] = useState('');
  const subscribe = () => {
    const body = email.trim() ? `${t('Your Email Address')}: ${email.trim()}` : '';
    Linking.openURL(
      `mailto:${CONTACT.email}?subject=${encodeURIComponent(t('Subscribe To Our Newsletter'))}&body=${encodeURIComponent(body)}`,
    ).catch(() => {});
  };
  return (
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
  );
}

/** Social buttons (yellow squares), same links as the website. */
export function Socials({ outline }) {
  const items = [
    { icon: 'logo-facebook', url: CONTACT.facebook, label: 'Facebook' },
    { icon: 'logo-instagram', url: CONTACT.instagram, label: 'Instagram' },
  ];
  return (
    <View style={{ flexDirection: 'row', gap: outline ? 12 : 26 }}>
      {items.map((s) => (
        <Pressable
          key={s.label}
          onPress={() => Linking.openURL(s.url).catch(() => {})}
          accessibilityRole="link"
          accessibilityLabel={s.label}
          style={[styles.social, outline && styles.socialOutline]}
        >
          <Ionicons name={s.icon} size={18} color={outline ? Y : '#000'} />
        </Pressable>
      ))}
    </View>
  );
}

/** Dark website footer: logo, text, socials, location, copyright. */
export function WebFooter() {
  const { t } = useLanguage();
  const font = useFont();
  return (
    <View style={styles.footer}>
      <Image
        source={require('../../assets/images/logo-footer.png')}
        style={styles.footerLogo}
        contentFit="contain"
        accessibilityLabel="Glow & Grow by Tahani"
      />
      <Text style={[styles.footerText, font(400)]}>
        {t('A Wonderful Serenity Has Taken Possession Of My Entire Soul, Like These.')}
      </Text>
      <Text style={[styles.footerHead, font(600)]}>{t('Our Socials')}</Text>
      <View style={{ marginBottom: 30 }}>
        <Socials />
      </View>
      <Text style={[styles.footerHead, font(600), { fontSize: 22, marginBottom: 6 }]}>{t('Locations')}</Text>
      <View style={styles.footerLine} />
      <Text style={[styles.footerHead, font(600), { marginTop: 10 }]}>{t('Riyadh, Saudi Arabia')}</Text>
      <Copyright />
    </View>
  );
}

export function Copyright({ light }) {
  const { t } = useLanguage();
  const font = useFont();
  return (
    <View style={[styles.copyright, light && { borderTopColor: '#eee', backgroundColor: '#fff' }]}>
      <Text style={[styles.footerText, font(400), { marginBottom: 0 }, light && { color: '#444' }]}>
        {`${t('Copyright ©')} ${new Date().getFullYear()} ${t('. All rights reserved.')}`}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  banner: { height: 200, backgroundColor: Y, overflow: 'hidden', alignItems: 'center', justifyContent: 'center' },
  bannerWord: { position: 'absolute', left: 0, bottom: -12, color: 'rgba(255,255,255,0.35)' },
  crumb: { backgroundColor: '#000', transform: [{ skewX: '-15deg' }], paddingHorizontal: 26, paddingVertical: 9, marginTop: 20 },
  crumbText: { color: '#fff', fontSize: 15, transform: [{ skewX: '15deg' }] },

  skew: { transform: [{ skewX: '-15deg' }], paddingHorizontal: 34, paddingVertical: 14, alignItems: 'center' },
  skewText: { fontSize: 15, transform: [{ skewX: '15deg' }] },
  sub: { fontSize: 17, textTransform: 'uppercase', marginBottom: 2 },
  title: { fontSize: 32, lineHeight: 40 },

  newsletter: { backgroundColor: Y, paddingHorizontal: 28, paddingVertical: 34, gap: 14 },
  newsTitle: { fontSize: 26, lineHeight: 32, color: '#fff', textAlign: 'center' },
  newsText: { fontSize: 14, lineHeight: 22, color: '#fff', textAlign: 'center', marginBottom: 8 },
  newsInputWrap: { backgroundColor: '#fff', transform: [{ skewX: '-15deg' }] },
  newsInput: { transform: [{ skewX: '15deg' }], minHeight: 50, paddingHorizontal: 22, fontSize: 15, color: '#222' },

  social: { width: 32, height: 32, backgroundColor: Y, alignItems: 'center', justifyContent: 'center' },
  socialOutline: { width: 35, height: 35, backgroundColor: 'transparent', borderWidth: 1, borderColor: Y },

  footer: { backgroundColor: DARK, alignItems: 'center', paddingTop: 44, paddingHorizontal: 24 },
  footerLogo: { width: 208, height: 60, marginBottom: 22 },
  footerText: { fontSize: 15, lineHeight: 24, color: '#aaa', textAlign: 'center', marginBottom: 34 },
  footerHead: { fontSize: 17, color: '#fff', marginBottom: 14, textAlign: 'center' },
  footerLine: { width: 70, height: 4, backgroundColor: Y, transform: [{ skewX: '-20deg' }] },
  copyright: {
    alignSelf: 'stretch',
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.1)',
    marginTop: 40,
    paddingVertical: 24,
  },
});
