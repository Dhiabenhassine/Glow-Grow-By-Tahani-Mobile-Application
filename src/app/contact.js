import { useState } from 'react';
import { Linking, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useLanguage } from '../context/LanguageContext';
import { CONTACT } from '../config';
import { Screen } from '../components/ui';
import { DARK, Newsletter, PageBanner, SkewButton, Socials, WebFooter, Y, useFont } from '../components/web';

// Built like the website "Contact Us" page (UserFront/src/pages/ContactUs.js):
// yellow FITNESS banner, dark contact-information card, underlined form, newsletter, footer.
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function InfoLine({ icon, text, onPress }) {
  const { dir } = useLanguage();
  const font = useFont();
  return (
    <Pressable
      onPress={onPress}
      disabled={!onPress}
      accessibilityRole={onPress ? 'link' : 'text'}
      style={[styles.infoLine, { flexDirection: dir.row }]}
    >
      <Ionicons name={icon} size={20} color={Y} style={{ width: 24 }} />
      <Text style={[styles.infoText, font(500), { textAlign: dir.textAlign }]} selectable>
        {text}
      </Text>
    </Pressable>
  );
}

function LineInput({ multiline, style, ...props }) {
  const { dir } = useLanguage();
  const font = useFont();
  return (
    <TextInput
      placeholderTextColor="#8a8a8a"
      multiline={multiline}
      numberOfLines={multiline ? 5 : 1}
      textAlignVertical={multiline ? 'top' : 'center'}
      accessibilityLabel={props.placeholder}
      style={[
        styles.lineInput,
        font(500),
        { textAlign: dir.textAlign, writingDirection: dir.writingDirection },
        multiline && { minHeight: 130 },
        style,
      ]}
      {...props}
    />
  );
}

export default function Contact() {
  const { t, dir, isRtl } = useLanguage();
  const font = useFont();
  const [form, setForm] = useState({ first: '', last: '', email: '', phone: '', message: '' });
  const [status, setStatus] = useState(null);
  const set = (k) => (v) => setForm((f) => ({ ...f, [k]: v }));

  // The website sends this form with EmailJS; the app opens the phone's email app with the
  // message already written, addressed to the team.
  const send = () => {
    const f = Object.fromEntries(Object.entries(form).map(([k, v]) => [k, v.trim()]));
    if (Object.values(f).some((v) => !v)) return setStatus({ ok: false, text: t('Please fill in all the fields.') });
    if (!EMAIL_RE.test(f.email)) return setStatus({ ok: false, text: t('Please enter a valid email address.') });
    const body =
      `${t('First Name')}: ${f.first}\n${t('Last Name')}: ${f.last}\n` +
      `${t('Your Email Address')}: ${f.email}\n${t('Phone')}: ${f.phone}\n\n${f.message}`;
    Linking.openURL(
      `mailto:${CONTACT.email}?subject=${encodeURIComponent(`${t('Contact Us')} - ${f.first} ${f.last}`)}&body=${encodeURIComponent(body)}`,
    )
      .then(() => setStatus({ ok: true, text: t('Your email app will open with your message ready to send.') }))
      .catch(() => setStatus({ ok: false, text: t('Something went wrong. Please try again later.') }));
  };

  return (
    <Screen edges={['bottom']} contentStyle={{ padding: 0, paddingBottom: 0 }} style={{ backgroundColor: '#fff' }}>
      <PageBanner title={t('Contact Us')} />

      <View style={styles.section}>
        {/* contact information */}
        <View style={styles.box}>
          <Text style={[styles.boxTitle, font(600), { textAlign: dir.textAlign }]}>{t('Contact Information')}</Text>
          <Text style={[styles.boxText, font(400), { textAlign: dir.textAlign }]}>
            {t('Fill up the form and our Team will get back to you within 24 hours.')}
          </Text>
          <InfoLine icon="location-sharp" text={t('Riyadh, Saudi Arabia')} />
          <InfoLine icon="call" text="+966-531379771" onPress={() => Linking.openURL(`tel:${CONTACT.phone}`)} />
          <InfoLine icon="mail" text={CONTACT.email} onPress={() => Linking.openURL(`mailto:${CONTACT.email}`)} />
          <Text style={[styles.socialTitle, font(600), { textAlign: dir.textAlign }]}>{t('Our Socials')}</Text>
          <View style={{ alignItems: dir.alignStart }}>
            <Socials />
          </View>
          {/* yellow corner shape from the website card */}
          <View style={[styles.shape, isRtl ? styles.shapeRtl : styles.shapeLtr]} />
        </View>

        {/* form */}
        <View style={{ marginTop: 34 }}>
          <LineInput placeholder={t('First Name')} value={form.first} onChangeText={set('first')} autoComplete="given-name" />
          <LineInput placeholder={t('Last Name')} value={form.last} onChangeText={set('last')} autoComplete="family-name" />
          <LineInput
            placeholder={t('Your Email Address')}
            value={form.email}
            onChangeText={set('email')}
            keyboardType="email-address"
            autoCapitalize="none"
            autoComplete="email"
          />
          <LineInput placeholder={t('Phone')} value={form.phone} onChangeText={set('phone')} keyboardType="phone-pad" autoComplete="tel" />
          <LineInput placeholder={t('Message...')} value={form.message} onChangeText={set('message')} multiline style={{ marginBottom: 30 }} />

          {status ? (
            <Text
              style={[styles.status, font(500), { color: status.ok ? '#2e9e5b' : '#d64545', textAlign: dir.textAlign }]}
              accessibilityLiveRegion="polite"
            >
              {status.text}
            </Text>
          ) : null}
          <SkewButton title={t('Send Message')} variant="black" onPress={send} style={{ alignSelf: 'stretch' }} />
        </View>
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
  box: { backgroundColor: DARK, paddingHorizontal: 30, paddingTop: 40, paddingBottom: 56, overflow: 'hidden' },
  boxTitle: { fontSize: 22, color: '#fff', marginBottom: 8 },
  boxText: { fontSize: 14, lineHeight: 22, color: 'rgba(255,255,255,0.5)', marginBottom: 26 },
  infoLine: { alignItems: 'center', gap: 12, marginBottom: 24 },
  infoText: { flexShrink: 1, fontSize: 15, color: '#fff' },
  socialTitle: { fontSize: 16, color: '#fff', marginTop: 16, marginBottom: 14 },
  shape: { position: 'absolute', bottom: 0, width: 0, height: 0, borderBottomWidth: 34, borderBottomColor: Y },
  shapeLtr: { right: 0, borderLeftWidth: 170, borderLeftColor: 'transparent' },
  shapeRtl: { left: 0, borderRightWidth: 170, borderRightColor: 'transparent' },

  lineInput: {
    borderBottomWidth: 1,
    borderBottomColor: '#808080',
    paddingVertical: 12,
    marginBottom: 22,
    fontSize: 16,
    color: '#000',
  },
  status: { fontSize: 14, marginBottom: 14 },
});
