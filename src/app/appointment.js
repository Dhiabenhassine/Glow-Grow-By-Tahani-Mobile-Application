import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import { useApi } from '../lib/useApi';
import { api, asList, idOf } from '../lib/api';
import { Button, Input, Row, Screen, SectionTitle, T } from '../components/ui';
import { colors, radius, spacing } from '../theme';

export default function Appointment() {
  const { t } = useLanguage();
  const { user } = useAuth();
  // Services = categories, like the website appointment form (pages/Appointment.js)
  const { data } = useApi('/courses/categories');
  const services = asList(data, 'categories');

  const [name, setName] = useState(user?.name ?? '');
  const [email, setEmail] = useState(user?.email ?? '');
  const [service, setService] = useState(null);
  const [accepted, setAccepted] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState(null);

  const submit = async () => {
    setMessage(null);
    if (!name.trim() || !email.trim()) return setMessage({ ok: false, text: t('Please fill in your name and email.') });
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
      setMessage({ ok: false, text: e.message || t('Failed to send appointment') });
    } finally {
      setBusy(false);
    }
  };

  return (
    <Screen>
      <SectionTitle label={t('Get in Touch')} title={t('Schedule An')} highlight={t('Appointment')} />

      <Input label={t('Name')} value={name} onChangeText={setName} autoComplete="name" />
      <Input
        label={t('Your Email')}
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        keyboardType="email-address"
        autoComplete="email"
      />

      <T style={{ fontWeight: '600', marginBottom: spacing.sm }}>{t('Select Service')}</T>
      <View style={{ gap: spacing.sm, marginBottom: spacing.lg }} accessibilityRole="radiogroup">
        {services.map((s) => {
          const active = idOf(service) === idOf(s);
          return (
            <Pressable
              key={idOf(s)}
              onPress={() => setService(s)}
              accessibilityRole="radio"
              accessibilityState={{ checked: active }}
              style={[styles.option, active && styles.optionActive]}
            >
              <Row>
                <Ionicons name={active ? 'radio-button-on' : 'radio-button-off'} size={20} color={active ? colors.black : colors.muted} />
                <T style={{ flex: 1, marginHorizontal: spacing.sm }}>{s.name}</T>
              </Row>
            </Pressable>
          );
        })}
      </View>

      <Pressable
        onPress={() => setAccepted((a) => !a)}
        accessibilityRole="checkbox"
        accessibilityState={{ checked: accepted }}
        style={{ marginBottom: spacing.lg }}
      >
        <Row>
          <Ionicons name={accepted ? 'checkbox' : 'square-outline'} size={24} color={accepted ? colors.primary : colors.muted} />
          <T style={{ flex: 1, marginHorizontal: spacing.sm }}>{t('I hereby accept all terms and conditions.')}</T>
        </Row>
      </Pressable>

      {message ? (
        <T style={{ color: message.ok ? colors.success : colors.danger, marginBottom: spacing.md }} accessibilityLiveRegion="polite">
          {message.text}
        </T>
      ) : null}

      <Button title={t('Appointment')} icon="send" onPress={submit} loading={busy} />
      {message?.ok ? (
        <Button title={t('Home')} variant="outline" style={{ marginTop: spacing.sm }} onPress={() => router.navigate('/')} />
      ) : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  option: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    padding: spacing.md,
    backgroundColor: colors.white,
  },
  optionActive: { borderColor: colors.primary, backgroundColor: colors.primaryLight },
});
