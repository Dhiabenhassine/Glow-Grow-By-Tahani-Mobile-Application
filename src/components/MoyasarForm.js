// Moyasar's own payment form inside the app (react-native-moyasar-sdk): card / mada with 3-D Secure,
// and Apple Pay on iPhone when an Apple Pay merchant ID is set (app.json -> expo.extra.applePayMerchantId).
// The SDK has no Google Pay. The web build uses MoyasarForm.web.js instead.
import { useMemo } from 'react';
import { Platform, View } from 'react-native';
import i18n, { changeLanguage } from 'i18next';
import {
  ApplePay,
  ApplePayConfig,
  CreditCard,
  CreditCardConfig,
  PaymentConfig,
  PaymentResponse,
  PaymentStatus,
} from 'react-native-moyasar-sdk';
import { APPLE_PAY_MERCHANT_ID } from '../config';
import { translate } from '../i18n';

/** Name shown on the Apple Pay sheet (English letters only). */
const STORE_NAME = 'Glow & Grow by Tahani';

/**
 * checkout: what the server returned for this purchase (publishable key, amount in halalas, metadata...).
 * onPaid(paymentId): Moyasar says paid; the server still checks it before activating anything.
 * onFailed(message): declined, cancelled or network error.
 */
export function MoyasarForm({ checkout, language, onPaid, onFailed }) {
  // The SDK shows its labels and error messages in English or Arabic.
  // It uses the shared i18next instance, so the app's chosen language is set there before the form draws.
  const sdkLanguage = language === 'ar' ? 'ar' : 'en';
  if (i18n.language !== sdkLanguage) changeLanguage(sdkLanguage).catch(() => {});

  const paymentConfig = useMemo(
    () =>
      new PaymentConfig({
        publishableApiKey: checkout.publishable_api_key,
        amount: checkout.amount, // halalas
        currency: checkout.currency || 'SAR',
        merchantCountryCode: 'SA',
        description: checkout.description,
        // purchase_id ties the Moyasar payment to our purchase: the server refuses it otherwise.
        metadata: checkout.metadata,
        supportedNetworks: ['mada', 'visa', 'mastercard'],
        creditCard: new CreditCardConfig({ saveCard: false, manual: false }),
        applePay:
          Platform.OS === 'ios' && APPLE_PAY_MERCHANT_ID
            ? new ApplePayConfig({ merchantId: APPLE_PAY_MERCHANT_ID, label: STORE_NAME, manual: false, saveCard: false })
            : undefined,
        // Card-based discounts would change the amount, and the server only accepts the exact price.
        applyCoupon: false,
      }),
    [checkout]
  );

  const onPaymentResult = (result) => {
    if (result instanceof PaymentResponse) {
      if (result.status === PaymentStatus.paid || result.status === PaymentStatus.captured) {
        onPaid(result.id);
      } else if (result.status === PaymentStatus.initiated) {
        onFailed(translate('The payment was not completed. Please try again.'));
      } else {
        onFailed(result.source?.message || translate('Payment failed. Please try again.'));
      }
      return;
    }
    // NetworkError, NetworkEndpointError, GeneralError, UnexpectedError
    onFailed(result?.message || translate('Payment failed. Please try again.'));
  };

  const showApplePay = Platform.OS === 'ios' && !!APPLE_PAY_MERCHANT_ID;

  return (
    <View>
      {showApplePay ? (
        <View style={{ marginBottom: 16 }}>
          <ApplePay paymentConfig={paymentConfig} onPaymentResult={onPaymentResult} style={{ buttonType: 'buy' }} />
        </View>
      ) : null}
      <CreditCard paymentConfig={paymentConfig} onPaymentResult={onPaymentResult} />
    </View>
  );
}
