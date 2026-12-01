import { StyleSheet, Text, View } from 'react-native';
import { useLanguage } from '../context/LanguageContext';
import { formatSar } from '../lib/api';
import { Row, T } from './ui';
import { colors, radius, spacing } from '../theme';

/** Monthly / quarterly prices of the healthy packages (whole riyals), with the original price when discounted. */
export function HealthyPrices({ pricePlans, pricePlansOriginal }) {
  const { t } = useLanguage();
  if (!pricePlans) return null;
  const plans = [
    { key: 'monthly', label: t('1 Month') },
    { key: 'quarterly', label: t('3 Months') },
  ].filter((p) => pricePlans[p.key] != null);

  return (
    <Row style={{ gap: spacing.sm }}>
      {plans.map((p) => {
        const price = pricePlans[p.key];
        const original = pricePlansOriginal?.[p.key];
        return (
          <View key={p.key} style={styles.box}>
            <T center variant="small">{p.label}</T>
            {original && original > price ? <Text style={styles.old}>{formatSar(original)}</Text> : null}
            <Text style={styles.price}>{formatSar(price)}</Text>
          </View>
        );
      })}
    </Row>
  );
}

const styles = StyleSheet.create({
  box: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: spacing.md,
    borderRadius: radius.md,
    backgroundColor: colors.background,
    borderWidth: 1,
    borderColor: colors.border,
  },
  price: { fontSize: 20, fontWeight: '800', color: colors.text },
  old: { fontSize: 13, color: colors.muted, textDecorationLine: 'line-through' },
});
