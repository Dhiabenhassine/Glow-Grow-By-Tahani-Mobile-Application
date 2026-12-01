import { useState } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { Image } from 'expo-image';
import { Ionicons } from '@expo/vector-icons';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import { useApi } from '../lib/useApi';
import { api, asList, idOf } from '../lib/api';
import { Screen } from '../components/ui';
import { Copyright, SectionHead, SkewButton, Y, useFont } from '../components/web';

// Built like the website appointment page (UserFront/src/pages/Appointment.js): dark textured
// background and the sentence form "Hey, My Name is ___, and I'm looking for: [service] ...".
// It is sent to the same backend endpoint as the website (POST /appointments).
const CREAM = '#fff2d0';
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function InlineInput(props) {
  const font = useFont();
  const { dir } = useLanguage();
  return (
    <TextInput
      placeholderTextColor="#fff"
      accessibilityLabel={props.placeholder}
      style={[styles.inlineInput, font(400), { writingDirection: dir.writingDirection }]}
      {...props}
    />
  );
}

export default function Appointment() {
  const { t, dir } = useLanguage();
  const font = useFont();
  const { user } = useAuth();
  // Services = categories, like the website
  const { data, loading } = useApi('/courses/categories');
  const services = asList(data, 'categories');

  const [name, setName] = useState(user?.name ?? '');
  const [email, setEmail] = useState(user?.email ?? '');
  const [service, setService] = useState(null);
  const [open, setOpen] = useState(false);
  const [accepted, setAccepted] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState(null);

  const sentence = [styles.sentence, font(500)];
  // ", and I'm looking for:" -> the comma stays after the name, the rest goes on the next line (like the website)
  const lookingFor = (t(", and I'm looking for:").match(/^\s*([,،]?)\s*(.*)$/) || []).slice(1);

  const submit = async () => {
    setMessage(null);
    if (!name.trim() || !email.trim()) return setMessage({ ok: false, text: t('Please fill in your name and email.') });
    if (!EMAIL_RE.test(email.trim())) return setMessage({ ok: false, text: t('Please enter a valid email address.') });
    if (!service) return setMessage({ ok: false, text: t('Please select a service') });
    if (!accepted) return setMessage({ ok: false, text: t('Please accept the terms and conditions.') });
    setBusy(true);
    try {
      await api('/appointments', {
        method: 'POST',
        body: { name: name.trim(), email: email.trim(), service: service.name },
      });
      setMessage({ ok: true, text: t('Appointment request sent successfully!') });
      setService(null);
      setAccepted(false);
    } catch (e) {
      setMessage({ ok: false, text: e.message || t('Failed to send message. Please try again.') });
    } finally {
      setBusy(false);
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: '#3b3b3b' }}>
      <Image source={require('../../assets/images/appointment-bg.webp')} style={StyleSheet.absoluteFill} contentFit="cover" />
      <Screen
        edges={['bottom']}
        style={{ backgroundColor: 'transparent' }}
        contentStyle={{ padding: 0, paddingBottom: 0, flexGrow: 1 }}
      >
        <View style={styles.content}>
          <SectionHead
            sub={t('Get in Touch')}
            title={t('Schedule An')}
            highlight={t('Appointment')}
            titleColor="#222"
            highlightColor={CREAM}
            subColor={CREAM}
          />

          {/* Hey, My Name is ___ , and I'm looking for: */}
          <View style={[styles.wrapRow, { flexDirection: dir.row }]}>
            <Text style={sentence}>{t('Hey, My Name is')}</Text>
            <View style={[styles.inputWithMark, { flexDirection: dir.row }]}>
              <InlineInput placeholder={t('Name')} value={name} onChangeText={setName} autoComplete="name" />
              <Text style={sentence}>{lookingFor[0]}</Text>
            </View>
            <Text style={[sentence, { flexBasis: '100%', textAlign: dir.textAlign }]}>{lookingFor[1]}</Text>
          </View>

          {/* service select */}
          <Pressable
            onPress={() => setOpen((o) => !o)}
            disabled={loading}
            accessibilityRole="button"
            accessibilityState={{ expanded: open, disabled: loading }}
            accessibilityLabel={service ? service.name : t('Select Service')}
            style={[styles.select, { flexDirection: dir.row, alignSelf: dir.alignStart }]}
          >
            {loading ? <ActivityIndicator color="#fff" size="small" /> : null}
            <Text style={[styles.selectText, font(400)]}>{service ? service.name : t('Select Service')}</Text>
            <Ionicons name={open ? 'chevron-up' : 'chevron-down'} size={16} color="#fff" />
          </Pressable>
          {open ? (
            <View style={[styles.menu, { alignSelf: dir.alignStart }]} accessibilityRole="radiogroup">
              {services.map((s) => {
                const active = idOf(service) === idOf(s);
                return (
                  <Pressable
                    key={idOf(s)}
                    onPress={() => {
                      setService(s);
                      setOpen(false);
                    }}
                    accessibilityRole="radio"
                    accessibilityState={{ checked: active }}
                    style={[styles.menuItem, active && { backgroundColor: Y }]}
                  >
                    <Text style={[styles.menuText, font(500), { color: active ? '#000' : '#fff', textAlign: dir.textAlign }]}>
                      {s.name}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          ) : null}

          {/* Get in consult with us at ___ ! */}
          <View style={[styles.wrapRow, { flexDirection: dir.row, marginTop: 18 }]}>
            <Text style={sentence}>{t('Get in consult with us at')}</Text>
            <View style={[styles.inputWithMark, { flexDirection: dir.row }]}>
              <InlineInput
                placeholder={t('Your Email')}
                value={email}
                onChangeText={setEmail}
                autoCapitalize="none"
                keyboardType="email-address"
                autoComplete="email"
              />
              <Text style={sentence}>!</Text>
            </View>
          </View>

          {/* terms */}
          <Pressable
            onPress={() => setAccepted((a) => !a)}
            accessibilityRole="checkbox"
            accessibilityState={{ checked: accepted }}
            style={[styles.check, { flexDirection: dir.row }]}
          >
            <View style={[styles.box, accepted && { backgroundColor: Y }]}>
              {accepted ? <Ionicons name="checkmark" size={16} color="#000" /> : null}
            </View>
            <Text style={[styles.checkText, font(500), { textAlign: dir.textAlign }]}>
              {t('I hereby accept all terms and conditions.')}
            </Text>
          </Pressable>

          {message ? (
            <View style={[styles.status, { backgroundColor: message.ok ? 'rgba(46,158,91,0.9)' : 'rgba(214,69,69,0.9)' }]}>
              <Text style={[styles.statusText, font(500), { textAlign: dir.textAlign }]} accessibilityLiveRegion="polite">
                {message.text}
              </Text>
            </View>
          ) : null}

          <SkewButton
            title={busy ? '…' : t('Appointment')}
            variant="black"
            onPress={submit}
            disabled={busy}
            accessibilityLabel={t('Appointment')}
            style={{ alignSelf: 'stretch', marginTop: 20 }}
          />
        </View>
        <Copyright light />
      </Screen>
    </View>
  );
}

const styles = StyleSheet.create({
  content: { flexGrow: 1, paddingHorizontal: 16, paddingTop: 48, paddingBottom: 60 },
  wrapRow: { flexWrap: 'wrap', alignItems: 'flex-end', columnGap: 8, rowGap: 14 },
  sentence: { fontSize: 16, lineHeight: 24, color: '#000' },
  inputWithMark: { flexGrow: 1, flexBasis: 150, minWidth: 150, alignItems: 'flex-end', gap: 4 },
  inlineInput: {
    flex: 1,
    minWidth: 0,
    borderBottomWidth: 1,
    borderBottomColor: '#000',
    paddingVertical: 6,
    paddingHorizontal: 8,
    fontSize: 15,
    color: '#fff',
    textAlign: 'center',
  },
  select: {
    marginTop: 18,
    minWidth: 190,
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#000',
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  selectText: { flexShrink: 1, fontSize: 15, color: '#fff' },
  menu: { minWidth: 240, marginTop: 6, backgroundColor: 'rgba(20,20,20,0.92)', paddingVertical: 4 },
  menuItem: { paddingVertical: 12, paddingHorizontal: 16 },
  menuText: { fontSize: 15 },
  check: { alignItems: 'center', gap: 12, marginTop: 26 },
  box: {
    width: 24,
    height: 24,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: Y,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkText: { flex: 1, fontSize: 14, color: '#000' },
  status: { marginTop: 18, padding: 12 },
  statusText: { color: '#fff', fontSize: 14 },
});
