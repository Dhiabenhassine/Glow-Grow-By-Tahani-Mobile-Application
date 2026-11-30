import { useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { Image } from 'expo-image';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import { Button, Input, LanguageSwitch, Row, T } from '../components/ui';
import { colors, radius, spacing } from '../theme';

// Same rule as the backend (routes/auth.js isStrongPassword) and the website.
const RULES = [
  { key: '15 chars', test: (p) => p.length >= 15 },
  { key: '1 uppercase', test: (p) => /[A-Z]/.test(p) },
  { key: '1 symbol', test: (p) => /[^A-Za-z0-9]/.test(p) },
];

export default function Login() {
  const { t, dir } = useLanguage();
  const { login, register, forgotPassword } = useAuth();
  const [mode, setMode] = useState('login'); // login | register | forgot
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState(null); // { text, ok }

  const switchMode = (m) => {
    setMode(m);
    setMessage(null);
  };

  const submit = async () => {
    setMessage(null);
    if (!email.trim()) return setMessage({ text: t('❌ Please enter your email address'), ok: false });
    if (mode !== 'forgot' && !password) return setMessage({ text: t('Please enter your password.'), ok: false });
    if (mode === 'register') {
      if (name.trim().length < 2) return setMessage({ text: t('Please enter your name.'), ok: false });
      if (!RULES.every((r) => r.test(password))) {
        return setMessage({ text: t('❌ Password must be at least 15 characters, include 1 uppercase letter and 1 symbol.'), ok: false });
      }
    }
    setBusy(true);
    try {
      if (mode === 'login') await login(email, password);
      else if (mode === 'register') await register(name, email, password);
      else {
        await forgotPassword(email);
        setMessage({ text: t('Password reset email sent! Please check your inbox.'), ok: true });
        return;
      }
      if (router.canGoBack()) router.back();
      else router.replace('/');
    } catch (e) {
      setMessage({ text: e.message, ok: false });
    } finally {
      setBusy(false);
    }
  };

  const title = mode === 'login' ? t('Sign In') : mode === 'register' ? t('Sign Up') : t('Forgot Password');

  return (
    <KeyboardAvoidingView style={{ flex: 1, backgroundColor: colors.dark }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <View style={{ alignItems: 'center', marginBottom: spacing.xl }}>
          <Image source={require('../../assets/images/logo.png')} style={styles.logo} contentFit="contain" />
          <LanguageSwitch dark />
        </View>

        <View style={styles.panel}>
          <T variant="h2" center style={{ marginBottom: spacing.lg }}>{title}</T>

          {mode === 'register' ? (
            <Input label={t('Name')} value={name} onChangeText={setName} autoComplete="name" textContentType="name" />
          ) : null}
          <Input
            label={t('Email')}
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
            autoComplete="email"
            keyboardType="email-address"
            textContentType="emailAddress"
          />
          {mode !== 'forgot' ? (
            <View>
              <Input
                label={t('Password')}
                value={password}
                onChangeText={setPassword}
                secureTextEntry={!showPassword}
                autoCapitalize="none"
                autoComplete={mode === 'register' ? 'new-password' : 'current-password'}
                textContentType={mode === 'register' ? 'newPassword' : 'password'}
                style={{ [dir.end === 'right' ? 'paddingRight' : 'paddingLeft']: 48 }}
              />
              <Pressable
                onPress={() => setShowPassword((s) => !s)}
                accessibilityRole="button"
                accessibilityLabel={showPassword ? t('Hide password') : t('Show password')}
                hitSlop={10}
                style={[styles.eye, { [dir.end]: 12 }]}
              >
                <Ionicons name={showPassword ? 'eye-off' : 'eye'} size={22} color={colors.muted} />
              </Pressable>
            </View>
          ) : null}

          {mode === 'register' ? (
            <View style={{ marginBottom: spacing.md }}>
              <T variant="small">{t('Select the required password parameters:')}</T>
              <Row style={{ gap: spacing.sm, marginTop: 6, flexWrap: 'wrap' }}>
                {RULES.map((r) => {
                  const ok = r.test(password);
                  return (
                    <Row key={r.key} style={[styles.rule, ok && { backgroundColor: '#e3f6ea' }]}>
                      <Ionicons name={ok ? 'checkmark-circle' : 'ellipse-outline'} size={16} color={ok ? colors.success : colors.muted} />
                      <T variant="small" style={{ marginHorizontal: 4, color: ok ? colors.success : colors.muted }}>{t(r.key)}</T>
                    </Row>
                  );
                })}
              </Row>
            </View>
          ) : null}

          {message ? (
            <T
              style={{ color: message.ok ? colors.success : colors.danger, marginBottom: spacing.md }}
              accessibilityLiveRegion="polite"
            >
              {message.text}
            </T>
          ) : null}

          <Button title={mode === 'forgot' ? t('Send Reset Link') : title} onPress={submit} loading={busy} />

          <View style={{ marginTop: spacing.lg, gap: spacing.md }}>
            {mode === 'login' ? (
              <>
                <Pressable onPress={() => switchMode('forgot')} accessibilityRole="button">
                  <T center style={styles.link}>{t('Forgot Password?')}</T>
                </Pressable>
                <Pressable onPress={() => switchMode('register')} accessibilityRole="button">
                  <T center style={styles.link}>{`${t("Don't have an account?")} ${t('Sign Up')}`}</T>
                </Pressable>
              </>
            ) : (
              <Pressable onPress={() => switchMode('login')} accessibilityRole="button">
                <T center style={styles.link}>
                  {mode === 'register' ? t('Already have an account? Sign In') : t('Back to Sign In')}
                </T>
              </Pressable>
            )}
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, justifyContent: 'center', padding: spacing.lg },
  logo: { width: 160, height: 70, marginBottom: spacing.md },
  panel: { backgroundColor: colors.white, borderRadius: radius.lg, padding: spacing.xl },
  eye: { position: 'absolute', top: 36 },
  rule: { paddingHorizontal: 8, paddingVertical: 4, borderRadius: radius.pill, backgroundColor: '#f1f1f1' },
  link: { color: '#7a6600', fontWeight: '700' },
});
