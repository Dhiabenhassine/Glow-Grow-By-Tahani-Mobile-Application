// Web build of the app: Moyasar's React Native SDK only runs on Android and iOS,
// so the browser version sends the customer to the website's own checkout.
import { View } from 'react-native';
import { useLanguage } from '../context/LanguageContext';
import { openWebsite } from '../lib/checkout';
import { Button, T } from './ui';
import { spacing } from '../theme';

export function MoyasarForm() {
  const { t } = useLanguage();
  return (
    <View>
      <T center style={{ marginBottom: spacing.md }}>{t('Payment is completed securely on our website.')}</T>
      <Button title={t('Purchase Now')} icon="card" onPress={() => openWebsite('/')} />
    </View>
  );
}
