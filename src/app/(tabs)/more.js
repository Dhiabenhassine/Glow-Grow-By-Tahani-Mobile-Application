import { Linking, StyleSheet, View } from 'react-native';
import { router } from 'expo-router';
import Constants from 'expo-constants';
import { Ionicons } from '@expo/vector-icons';
import { useLanguage } from '../../context/LanguageContext';
import { CONTACT } from '../../config';
import { openWebsite } from '../../lib/checkout';
import { Card, LanguageSwitch, Row, Screen, T } from '../../components/ui';
import { colors, radius, spacing } from '../../theme';
import { LABELS } from '../../i18n/services';

function Item({ icon, label, onPress }) {
  const { dir } = useLanguage();
  return (
    <Card onPress={onPress} style={styles.item} accessibilityLabel={label}>
      <Row>
        <View style={styles.icon}>
          <Ionicons name={icon} size={20} color={colors.black} />
        </View>
        <T style={{ flex: 1, marginHorizontal: spacing.md, fontWeight: '600' }}>{label}</T>
        <Ionicons name={dir.chevron} size={18} color={colors.muted} />
      </Row>
    </Card>
  );
}

export default function More() {
  const { t, language } = useLanguage();
  const serviceLabels = LABELS[language] ?? LABELS.en;
  return (
    <Screen>
      <Card>
        <T variant="h3" style={{ marginBottom: spacing.md }}>{t('Language')}</T>
        <LanguageSwitch />
      </Card>

      <Item icon="information-circle" label={t('About Us')} onPress={() => router.push('/about')} />
      <Item icon="grid" label={serviceLabels.services} onPress={() => router.push('/services')} />
      <Item icon="reader" label={serviceLabels.details} onPress={() => router.push('/services-details')} />
      <Item icon="calendar" label={t('Book an Appointment')} onPress={() => router.push('/appointment')} />
      <Item icon="calculator" label={t('Weight Calculator')} onPress={() => router.push('/bmi')} />
      <Item icon="chatbubbles" label={t('Contact Us')} onPress={() => router.push('/contact')} />
      <Item icon="logo-whatsapp" label="WhatsApp" onPress={() => Linking.openURL(`https://wa.me/${CONTACT.whatsapp}`)} />
      <Item icon="globe" label={t('Our website')} onPress={() => openWebsite('/')} />

      <T variant="small" center style={{ marginTop: spacing.lg }}>
        {`Glow & Grow by Tahani · v${Constants.expoConfig?.version ?? '1.0.0'}`}
      </T>
    </Screen>
  );
}

const styles = StyleSheet.create({
  item: { paddingVertical: spacing.md },
  icon: {
    width: 38,
    height: 38,
    borderRadius: radius.md,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
