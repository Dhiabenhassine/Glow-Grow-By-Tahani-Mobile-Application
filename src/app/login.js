import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Animated,
  Easing,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
  useWindowDimensions,
} from 'react-native';
import { router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import { LanguageSwitch } from '../components/ui';
import { useFont } from '../components/web';

// Built like the website login page (UserFront/src/pages/login2.js + assets/css/App.css):
// black page with a grid of dark squares and a gold light band sliding down behind them,
// dark "Sign In / Sign Up / Forgot Password" box, floating-label inputs, gold submit button.
const GOLD = 'rgb(201, 204, 2)';

// Same rule as the backend (routes/auth.js isStrongPassword) and the website.
const RULES = [
  { key: '15 chars', test: (p) => p.length >= 15 },
  { key: '1 uppercase', test: (p) => /[A-Z]/.test(p) },
  { key: '1 symbol', test: (p) => /[^A-Za-z0-9]/.test(p) },
];

/** Website ".background": grid of #181818 squares, gold gradient sweeping down through the gaps. */
function GridBackground() {
  const { width, height } = useWindowDimensions();
  const [sweep] = useState(() => new Animated.Value(0));

  useEffect(() => {
    const loop = Animated.loop(
      Animated.timing(sweep, { toValue: 1, duration: 5000, easing: Easing.linear, useNativeDriver: true }),
    );
    loop.start();
    return () => loop.stop();
  }, [sweep]);

  const size = Math.floor(width * 0.14) - 2; // website: calc(14vw - 2px) on phones
  const cols = Math.ceil(width / (size + 2)) + 1;
  const rows = Math.ceil(height / (size + 2)) + 1;
  const translateY = sweep.interpolate({ inputRange: [0, 1], outputRange: [-height, height] });

  return (
    <View style={[StyleSheet.absoluteFill, { backgroundColor: '#000', overflow: 'hidden' }]} pointerEvents="none">
      <Animated.View style={[StyleSheet.absoluteFill, { transform: [{ translateY }] }]}>
        <LinearGradient colors={['#000', GOLD, '#000']} style={StyleSheet.absoluteFill} />
      </Animated.View>
      <View style={[styles.grid, { width: cols * (size + 2), left: (width - cols * (size + 2)) / 2 }]}>
        {Array.from({ length: cols * rows }, (_, i) => (
          <View key={i} style={{ width: size, height: size, backgroundColor: '#181818' }} />
        ))}
      </View>
    </View>
  );
}

/** Website ".inputBox": dark field whose label floats up and turns gold once focused or filled. */
function FloatingInput({ label, value, onChangeText, rightSlot, ...props }) {
  const { dir } = useLanguage();
  const font = useFont();
  const [focused, setFocused] = useState(false);
  const up = focused || !!value;
  return (
    <View style={styles.inputBox}>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        accessibilityLabel={label}
        placeholderTextColor="transparent"
        style={[
          styles.input,
          font(500),
          { textAlign: dir.textAlign, writingDirection: dir.writingDirection },
          rightSlot ? { [dir.end === 'right' ? 'paddingRight' : 'paddingLeft']: 52 } : null,
        ]}
        {...props}
      />
      <Text
        pointerEvents="none"
        style={[
          styles.floatLabel,
          font(400),
          { [dir.start]: 0 },
          up ? { top: 4, fontSize: 11.5, color: GOLD } : { top: 15, fontSize: 14.5, color: '#aaa' },
        ]}
      >
        {label}
      </Text>
      {rightSlot ? <View style={[styles.rightSlot, { [dir.end]: 8 }]}>{rightSlot}</View> : null}
    </View>
  );
}

export default function Login() {
  const { t, dir } = useLanguage();
  const font = useFont();
  const { login, register, forgotPassword } = useAuth();
  const [mode, setMode] = useState('login'); // login | register | forgot
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');

  const switchMode = (m) => {
    setMode(m);
    setMessage('');
  };

  const close = () => (router.canGoBack() ? router.back() : router.replace('/'));

  const submit = async () => {
    setMessage('');
    if (!email.trim()) return setMessage(t('❌ Please enter your email address'));
    if (mode !== 'forgot' && !password) return setMessage(`❌ ${t('Please enter your password.')}`);
    if (mode === 'register') {
      if (name.trim().length < 2) return setMessage(`❌ ${t('Please enter your name.')}`);
      if (!RULES.every((r) => r.test(password))) {
        return setMessage(t('❌ Password must be at least 15 characters, include 1 uppercase letter and 1 symbol.'));
      }
    }
    setBusy(true);
    try {
      if (mode === 'login') await login(email, password);
      else if (mode === 'register') await register(name, email, password);
      else {
        await forgotPassword(email);
        setMessage(`✅ ${t('Password reset email sent! Please check your inbox.')}`);
        return;
      }
      close();
    } catch (e) {
      setMessage(`❌ ${e.message}`);
    } finally {
      setBusy(false);
    }
  };

  const title = mode === 'login' ? t('Sign In') : mode === 'register' ? t('Sign Up') : t('Forgot Password');
  const submitLabel = mode === 'login' ? t('Login') : mode === 'register' ? t('Sign Up') : t('Send Reset Link');

  return (
    <View style={{ flex: 1, backgroundColor: '#000' }}>
      <GridBackground />
      <SafeAreaView style={{ flex: 1 }} edges={['top', 'bottom']}>
        {/* close + language (the website page has its own URL instead) */}
        <View style={[styles.topBar, { flexDirection: dir.row }]}>
          <Pressable onPress={close} accessibilityRole="button" accessibilityLabel={t('Close')} hitSlop={10} style={styles.close}>
            <Ionicons name="close" size={24} color="#fff" />
          </Pressable>
          <LanguageSwitch dark />
        </View>

        <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
          <ScrollView contentContainerStyle={styles.wrapper} keyboardShouldPersistTaps="handled">
            <View style={styles.signin}>
              <Text style={[styles.title, font(700)]} accessibilityRole="header">
                {title}
              </Text>

              <View style={styles.form}>
                {mode === 'register' ? (
                  <FloatingInput label={t('Name')} value={name} onChangeText={setName} autoComplete="name" textContentType="name" />
                ) : null}

                <FloatingInput
                  label={t('Email')}
                  value={email}
                  onChangeText={setEmail}
                  autoCapitalize="none"
                  autoComplete="email"
                  keyboardType="email-address"
                  textContentType="emailAddress"
                />

                {mode !== 'forgot' ? (
                  <FloatingInput
                    label={t('Password')}
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry={!showPassword}
                    autoCapitalize="none"
                    autoComplete={mode === 'register' ? 'new-password' : 'current-password'}
                    textContentType={mode === 'register' ? 'newPassword' : 'password'}
                    rightSlot={
                      <Pressable
                        onPress={() => setShowPassword((s) => !s)}
                        accessibilityRole="button"
                        accessibilityLabel={showPassword ? t('Hide password') : t('Show password')}
                        hitSlop={8}
                      >
                        <Text style={styles.eye}>{showPassword ? '🙈' : '👁️'}</Text>
                      </Pressable>
                    }
                  />
                ) : null}

                {mode === 'register' ? (
                  <View>
                    <Text style={[styles.rulesText, font(400), { textAlign: dir.textAlign }]}>
                      {t('Select the required password parameters:')}
                    </Text>
                    <View style={[styles.rules, { flexDirection: dir.row }]}>
                      {RULES.map((r) => {
                        const ok = r.test(password);
                        return (
                          <View key={r.key} style={{ flexDirection: dir.row, alignItems: 'center', gap: 6 }}>
                            <Text style={{ fontSize: 13 }}>{ok ? '✅' : '❌'}</Text>
                            <Text style={[styles.ruleText, font(400)]}>{t(r.key)}</Text>
                          </View>
                        );
                      })}
                    </View>
                  </View>
                ) : null}

                {/* links row: left = forgot / back, right = sign up (gold) */}
                <View style={[styles.links, { flexDirection: dir.row }]}>
                  {mode === 'login' ? (
                    <>
                      <Pressable onPress={() => switchMode('forgot')} accessibilityRole="button">
                        <Text style={[styles.linkWhite, font(400), { textDecorationLine: 'underline' }]}>{t('Forgot Password?')}</Text>
                      </Pressable>
                      <Pressable onPress={() => switchMode('register')} accessibilityRole="button">
                        <Text style={[styles.linkGold, font(600), { textAlign: dir.end }]}>
                          {t("Don't have an account?")}
                          {'\n'}
                          <Text style={font(800, true)}>{t('Sign Up')}</Text>
                        </Text>
                      </Pressable>
                    </>
                  ) : mode === 'register' ? (
                    <Pressable onPress={() => switchMode('login')} accessibilityRole="button">
                      <Text style={[styles.linkWhite, font(400)]}>{t('Already have an account? Sign In')}</Text>
                    </Pressable>
                  ) : (
                    <Pressable onPress={() => switchMode('login')} accessibilityRole="button">
                      <Text style={[styles.linkWhite, font(400), { textDecorationLine: 'underline' }]}>{t('Back to Sign In')}</Text>
                    </Pressable>
                  )}
                </View>

                <Pressable
                  onPress={submit}
                  disabled={busy}
                  accessibilityRole="button"
                  accessibilityLabel={submitLabel}
                  accessibilityState={{ busy, disabled: busy }}
                  style={({ pressed }) => [styles.submit, { opacity: pressed || busy ? 0.6 : 1 }]}
                >
                  {busy ? <ActivityIndicator color="#000" /> : <Text style={[styles.submitText, font(600)]}>{submitLabel}</Text>}
                </Pressable>
              </View>

              {message ? (
                <Text style={[styles.message, font(500)]} accessibilityLiveRegion="polite">
                  {message}
                </Text>
              ) : null}
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  grid: { position: 'absolute', top: 0, bottom: 0, flexDirection: 'row', flexWrap: 'wrap', gap: 2, alignContent: 'center' },
  topBar: { justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16, paddingTop: 6 },
  close: { width: 40, height: 40, borderRadius: 20, backgroundColor: 'rgba(34,34,34,0.9)', alignItems: 'center', justifyContent: 'center' },
  wrapper: { flexGrow: 1, justifyContent: 'center', alignItems: 'center', paddingVertical: 40 },
  signin: {
    width: '90%',
    maxWidth: 400,
    backgroundColor: '#222',
    paddingHorizontal: 20,
    paddingVertical: 25,
    borderRadius: 8,
    gap: 40,
    shadowColor: '#000',
    shadowOpacity: 0.9,
    shadowRadius: 35,
    shadowOffset: { width: 0, height: 15 },
    elevation: 12,
  },
  title: { fontSize: 24, color: GOLD, textTransform: 'uppercase', textAlign: 'center' },
  form: { gap: 25 },
  inputBox: { position: 'relative' },
  input: {
    backgroundColor: '#333',
    borderRadius: 4,
    color: '#fff',
    fontSize: 14.5,
    paddingTop: 20,
    paddingBottom: 7,
    paddingHorizontal: 10,
    minHeight: 50,
  },
  floatLabel: { position: 'absolute', paddingHorizontal: 10 },
  rightSlot: { position: 'absolute', top: 0, bottom: 0, justifyContent: 'center' },
  eye: { fontSize: 26 },
  rulesText: { color: '#ccc', fontSize: 14 },
  rules: { flexWrap: 'wrap', gap: 12, marginTop: 8 },
  ruleText: { color: '#fff', fontSize: 14 },
  links: { justifyContent: 'space-between', alignItems: 'flex-start', gap: 12 },
  linkWhite: { color: '#fff', fontSize: 14 },
  linkGold: { color: GOLD, fontSize: 14 },
  submit: { backgroundColor: GOLD, borderRadius: 4, paddingVertical: 10, alignItems: 'center', minHeight: 46, justifyContent: 'center' },
  submitText: { color: '#000', fontSize: 17.5, letterSpacing: 0.9 },
  message: { color: '#fff', textAlign: 'center', marginTop: -20 },
});
