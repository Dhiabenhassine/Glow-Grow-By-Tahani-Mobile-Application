import { useState } from 'react';
import { Keyboard, Pressable, StyleSheet, Text, View } from 'react-native';
import { useLanguage } from '../context/LanguageContext';
import { Button, Card, Input, Row, Screen, SectionTitle, T } from '../components/ui';
import { colors, radius, spacing } from '../theme';

// Same categories as the website calculator (pages/WeightCalculator.js).
function category(bmi) {
  if (bmi < 18.5) return { key: 'Underweight', color: '#3b82c4' };
  if (bmi < 25) return { key: 'Healthy weight', color: colors.success };
  if (bmi < 30) return { key: 'Overweight', color: '#d98a00' };
  return { key: 'Obese', color: colors.danger };
}

const TABLE = [
  { range: 'Below 18.5', key: 'Underweight' },
  { range: '18.5 - 24.9', key: 'Healthy weight' },
  { range: '25.0 - 29.9', key: 'Overweight' },
  { range: '30.0 and above', key: 'Obese' },
];

export default function Bmi() {
  const { t } = useLanguage();
  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');
  const [gender, setGender] = useState('Male');
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const calculate = () => {
    Keyboard.dismiss();
    const h = parseFloat(String(height).replace(',', '.'));
    const w = parseFloat(String(weight).replace(',', '.'));
    if (!h || !w || h <= 0 || w <= 0) {
      setResult(null);
      return setError(t('Please enter both height and weight.'));
    }
    setError(null);
    const bmi = w / Math.pow(h / 100, 2);
    setResult({ bmi: bmi.toFixed(1), ...category(bmi) });
  };

  return (
    <Screen>
      <SectionTitle label={t('Weight Calculator')} title={t('Body Mass Index')} />
      <T variant="small" style={{ marginBottom: spacing.lg }}>
        {t('Calculate your BMI and understand your body’s weight category instantly.')}
      </T>

      <Row style={{ gap: spacing.md }}>
        <View style={{ flex: 1 }}>
          <Input label={t('Height / Cm')} value={height} onChangeText={setHeight} keyboardType="decimal-pad" />
        </View>
        <View style={{ flex: 1 }}>
          <Input label={t('Weight / Kg')} value={weight} onChangeText={setWeight} keyboardType="decimal-pad" />
        </View>
      </Row>

      <T style={{ fontWeight: '600', marginBottom: spacing.sm }}>{t('Gender')}</T>
      <Row style={{ gap: spacing.sm, marginBottom: spacing.lg }} accessibilityRole="radiogroup">
        {['Male', 'Female', 'Other'].map((g) => (
          <Pressable
            key={g}
            onPress={() => setGender(g)}
            accessibilityRole="radio"
            accessibilityState={{ checked: gender === g }}
            style={[styles.chip, gender === g && styles.chipActive]}
          >
            <Text style={styles.chipText}>{t(g)}</Text>
          </Pressable>
        ))}
      </Row>

      {error ? <T style={{ color: colors.danger, marginBottom: spacing.md }}>{error}</T> : null}
      <Button title={t('Calculate BMI')} icon="calculator" onPress={calculate} />

      {result ? (
        <Card style={{ marginTop: spacing.lg, alignItems: 'center' }} accessibilityLiveRegion="polite">
          <T center variant="small">{t('Your BMI:')}</T>
          <Text style={[styles.bmi, { color: result.color }]}>{result.bmi}</Text>
          <T center style={{ fontWeight: '700', color: result.color }}>{`${t('Status:')} ${t(result.key)}`}</T>
        </Card>
      ) : null}

      <Card style={{ marginTop: spacing.lg, padding: 0, overflow: 'hidden' }}>
        <Row style={[styles.tr, { backgroundColor: colors.dark }]}>
          <T style={[styles.td, { color: colors.white, fontWeight: '700' }]}>{t('BMI')}</T>
          <T style={[styles.td, { color: colors.white, fontWeight: '700' }]}>{t('Weight Status')}</T>
        </Row>
        {TABLE.map((r) => (
          <Row key={r.key} style={[styles.tr, result?.key === r.key && { backgroundColor: colors.primaryLight }]}>
            <T style={styles.td}>{t(r.range)}</T>
            <T style={styles.td}>{t(r.key)}</T>
          </Row>
        ))}
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  chip: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: spacing.md,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.white,
  },
  chipActive: { backgroundColor: colors.primary, borderColor: colors.primary },
  chipText: { fontWeight: '700', color: colors.text },
  bmi: { fontSize: 48, fontWeight: '900', marginVertical: spacing.sm },
  tr: { borderBottomWidth: 1, borderBottomColor: colors.border },
  td: { flex: 1, padding: spacing.md },
});
