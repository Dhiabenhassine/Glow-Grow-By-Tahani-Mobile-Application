import { Linking, StyleSheet, View } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useLanguage } from '../context/LanguageContext';
import { CONTACT } from '../config';
import { Button, Card, Row, Screen, SectionTitle, T } from '../components/ui';
import { colors, radius, spacing } from '../theme';

function Line({ icon, label, value, onPress }) {
  return (
    <Card onPress={onPress} accessibilityLabel={`${label}: ${value}`}>
      <Row>
        <View style={styles.icon}>
          <Ionicons name={icon} size={20} color={colors.black} />
        </View>
        <View style={{ flex: 1, marginHorizontal: spacing.md }}>
          <T variant="small">{label}</T>
          <T style={{ fontWeight: '700' }} selectable>
            {value}
          </T>
        </View>
      </Row>
    </Card>
  );
}

export default function Contact() {
  const { t } = useLanguage();
  return (
    <Screen>
      <SectionTitle label={t('Get in Touch')} title={t('Contact Information')} />
      <T style={{ color: colors.muted, marginBottom: spacing.lg }}>
        {t('Call, message or email us: our team will get back to you within 24 hours.')}
      </T>

      <Line icon="location" label={t('Locations')} value={t('Riyadh, Saudi Arabia')} />
      <Line
        icon="call"
        label={t('Phone')}
        value={CONTACT.phoneDisplay}
        onPress={() => Linking.openURL(`tel:${CONTACT.phone}`)}
      />
      <Line
        icon="logo-whatsapp"
        label="WhatsApp"
        value={CONTACT.phoneDisplay}
        onPress={() => Linking.openURL(`https://wa.me/${CONTACT.whatsapp}`)}
      />
      <Line
        icon="mail"
        label={t('Email')}
        value={CONTACT.email}
        onPress={() => Linking.openURL(`mailto:${CONTACT.email}`)}
      />

      <Button
        title={t('Book an Appointment')}
        icon="calendar"
        style={{ marginTop: spacing.lg }}
        onPress={() => router.push('/appointment')}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  icon: {
    width: 38,
    height: 38,
    borderRadius: radius.md,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
