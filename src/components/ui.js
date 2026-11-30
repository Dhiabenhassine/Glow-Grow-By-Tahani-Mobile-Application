import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useLanguage } from '../context/LanguageContext';
import { colors, radius, shadow, spacing } from '../theme';

// Direction of a string from its first strong letter (Arabic/Hebrew = rtl, Latin = ltr), so
// English pack names stay readable in the Arabic layout and Arabic names in the English one.
const RTL_CHAR = /[֐-ࣿיִ-﷿ﹰ-﻿]/;
const LTR_CHAR = /[A-Za-zÀ-ɏ]/;
function textDirection(children, fallback) {
  const s = typeof children === 'string' ? children : Array.isArray(children) ? children.filter((c) => typeof c === 'string').join('') : '';
  for (const ch of s) {
    if (RTL_CHAR.test(ch)) return 'rtl';
    if (LTR_CHAR.test(ch)) return 'ltr';
  }
  return fallback;
}

/** Text that follows the language direction (right-aligned in Arabic). */
export function T({ style, variant = 'body', children, center, ...rest }) {
  const { dir } = useLanguage();
  return (
    <Text
      style={[
        styles[variant],
        { textAlign: center ? 'center' : dir.textAlign, writingDirection: textDirection(children, dir.writingDirection) },
        style,
      ]}
      {...rest}
    >
      {children}
    </Text>
  );
}

/** Page container: safe area + optional scroll + pull-to-refresh. */
export function Screen({ children, scroll = true, refreshControl, edges = ['bottom'], style, contentStyle }) {
  return (
    <SafeAreaView style={[styles.screen, style]} edges={edges}>
      {scroll ? (
        <ScrollView
          contentContainerStyle={[styles.screenContent, contentStyle]}
          refreshControl={refreshControl}
          keyboardShouldPersistTaps="handled"
        >
          {children}
        </ScrollView>
      ) : (
        <View style={[styles.screenContent, { flex: 1 }, contentStyle]}>{children}</View>
      )}
    </SafeAreaView>
  );
}

/** Horizontal row that flips for Arabic. */
export function Row({ style, children, ...rest }) {
  const { dir } = useLanguage();
  return (
    <View style={[{ flexDirection: dir.row, alignItems: 'center' }, style]} {...rest}>
      {children}
    </View>
  );
}

export function Button({ title, onPress, variant = 'primary', icon, loading, disabled, style, accessibilityLabel }) {
  const { dir } = useLanguage();
  const isPrimary = variant === 'primary';
  const isDark = variant === 'dark';
  const fg = isPrimary ? colors.black : isDark ? colors.white : colors.dark;
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled || loading}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel || title}
      accessibilityState={{ disabled: !!(disabled || loading), busy: !!loading }}
      style={({ pressed }) => [
        styles.button,
        isPrimary && { backgroundColor: colors.primary },
        isDark && { backgroundColor: colors.dark },
        variant === 'outline' && { backgroundColor: 'transparent', borderWidth: 1.5, borderColor: colors.dark },
        { flexDirection: dir.row, opacity: disabled ? 0.5 : pressed ? 0.85 : 1 },
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={fg} />
      ) : (
        <>
          {icon ? <Ionicons name={icon} size={18} color={fg} style={{ marginHorizontal: 6 }} /> : null}
          <Text style={[styles.buttonText, { color: fg }]}>{title}</Text>
        </>
      )}
    </Pressable>
  );
}

export function Card({ children, style, onPress, accessibilityLabel }) {
  if (onPress) {
    return (
      <Pressable
        onPress={onPress}
        accessibilityRole="button"
        accessibilityLabel={accessibilityLabel}
        style={({ pressed }) => [styles.card, { opacity: pressed ? 0.9 : 1 }, style]}
      >
        {children}
      </Pressable>
    );
  }
  return <View style={[styles.card, style]}>{children}</View>;
}

export function Loading({ label }) {
  return (
    <View style={styles.center} accessibilityLiveRegion="polite">
      <ActivityIndicator size="large" color={colors.primary} />
      {label ? <T center style={{ marginTop: spacing.md, color: colors.muted }}>{label}</T> : null}
    </View>
  );
}

export function ErrorState({ message, onRetry }) {
  const { t } = useLanguage();
  return (
    <View style={styles.center}>
      <Ionicons name="cloud-offline-outline" size={42} color={colors.muted} />
      <T center style={{ marginVertical: spacing.md, color: colors.muted }}>{message}</T>
      {onRetry ? <Button title={t('Try again')} onPress={onRetry} variant="outline" icon="refresh" /> : null}
    </View>
  );
}

export function Empty({ message, icon = 'albums-outline' }) {
  return (
    <View style={styles.center}>
      <Ionicons name={icon} size={42} color={colors.muted} />
      <T center style={{ marginTop: spacing.md, color: colors.muted }}>{message}</T>
    </View>
  );
}

/** Section heading in the website style: small gold label + bold title. */
export function SectionTitle({ label, title, highlight, center }) {
  return (
    <View style={{ marginBottom: spacing.lg }}>
      {label ? (
        <T variant="label" center={center}>
          {label}
        </T>
      ) : null}
      <T variant="h2" center={center}>
        {title}
        {highlight ? <Text style={{ color: colors.primary }}> {highlight}</Text> : null}
      </T>
    </View>
  );
}

export function Badge({ text, tone = 'gold' }) {
  const bg = tone === 'green' ? '#e3f6ea' : tone === 'red' ? '#fde8e8' : colors.primaryLight;
  const fg = tone === 'green' ? colors.success : tone === 'red' ? colors.danger : '#7a6600';
  return (
    <View style={[styles.badge, { backgroundColor: bg }]}>
      <Text style={[styles.badgeText, { color: fg }]}>{text}</Text>
    </View>
  );
}

export function Input({ label, error, style, ...props }) {
  const { dir } = useLanguage();
  return (
    <View style={{ marginBottom: spacing.md }}>
      {label ? <T style={styles.inputLabel}>{label}</T> : null}
      <TextInput
        placeholderTextColor="#9a9a9a"
        style={[
          styles.input,
          { textAlign: dir.textAlign, writingDirection: dir.writingDirection },
          error && { borderColor: colors.danger },
          style,
        ]}
        accessibilityLabel={label || props.placeholder}
        {...props}
      />
      {error ? <T style={styles.inputError}>{error}</T> : null}
    </View>
  );
}

/** EN | FR | ع segmented control. */
export function LanguageSwitch({ dark }) {
  const { language, setLanguage, languages, t } = useLanguage();
  return (
    <View
      style={[styles.lang, dark && { backgroundColor: colors.dark }]}
      accessibilityRole="radiogroup"
      accessibilityLabel={t('Language')}
    >
      {languages.map((l) => {
        const active = language === l.code;
        return (
          <Pressable
            key={l.code}
            onPress={() => setLanguage(l.code)}
            accessibilityRole="radio"
            accessibilityState={{ checked: active }}
            accessibilityLabel={l.label}
            hitSlop={6}
            style={[styles.langBtn, active && { backgroundColor: colors.primary }]}
          >
            <Text style={[styles.langText, { color: active ? colors.black : dark ? colors.white : colors.dark }]}>
              {l.short}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  screenContent: { padding: spacing.lg, paddingBottom: spacing.xxl },
  body: { fontSize: 15, lineHeight: 22, color: colors.text },
  small: { fontSize: 13, lineHeight: 18, color: colors.muted },
  label: { fontSize: 12, fontWeight: '700', letterSpacing: 1, color: colors.primary, textTransform: 'uppercase', marginBottom: 4 },
  h1: { fontSize: 30, fontWeight: '800', color: colors.text },
  h2: { fontSize: 24, fontWeight: '800', color: colors.text },
  h3: { fontSize: 18, fontWeight: '700', color: colors.text },
  button: {
    minHeight: 48,
    paddingHorizontal: spacing.xl,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.dark,
  },
  buttonText: { fontSize: 16, fontWeight: '700' },
  card: { backgroundColor: colors.surface, borderRadius: radius.lg, padding: spacing.lg, marginBottom: spacing.md, ...shadow },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: spacing.xl, minHeight: 260 },
  badge: { alignSelf: 'flex-start', paddingHorizontal: 10, paddingVertical: 4, borderRadius: radius.pill },
  badgeText: { fontSize: 12, fontWeight: '700' },
  inputLabel: { fontSize: 13, fontWeight: '600', marginBottom: 6, color: colors.text },
  input: {
    minHeight: 48,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    backgroundColor: colors.white,
    fontSize: 16,
    color: colors.text,
  },
  inputError: { color: colors.danger, fontSize: 13, marginTop: 4 },
  lang: { flexDirection: 'row', backgroundColor: '#f0f0f0', borderRadius: radius.pill, padding: 3, alignSelf: 'center' },
  langBtn: { minWidth: 40, height: 34, borderRadius: radius.pill, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 10 },
  langText: { fontSize: 14, fontWeight: '700' },
});
