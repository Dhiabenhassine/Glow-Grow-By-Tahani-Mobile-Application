// Expo config plugin for react-native-moyasar-sdk (the android/ and ios/ folders are generated, never edited):
// - Android: the SDK uses data binding, which the app module must enable too (Moyasar install guide).
// - iOS: Apple Pay needs the "in-app payments" entitlement with the merchant ID from
//   expo.extra.applePayMerchantId. Left out while that ID is empty (Apple Pay is then hidden in the app).
const { withAppBuildGradle, withEntitlementsPlist } = require('expo/config-plugins');

function withDataBinding(config) {
  return withAppBuildGradle(config, (cfg) => {
    let src = cfg.modResults.contents;
    if (!/dataBinding\s+(true|=\s*true)/.test(src)) {
      src = src.replace(/android\s*\{/, (m) => `${m}\n    buildFeatures {\n        dataBinding true\n    }`);
      cfg.modResults.contents = src;
    }
    return cfg;
  });
}

function withApplePayEntitlement(config) {
  const merchantId = config.extra?.applePayMerchantId;
  if (!merchantId) return config;
  return withEntitlementsPlist(config, (cfg) => {
    const key = 'com.apple.developer.in-app-payments';
    const list = new Set(cfg.modResults[key] || []);
    list.add(merchantId);
    cfg.modResults[key] = [...list];
    return cfg;
  });
}

module.exports = function withMoyasar(config) {
  return withApplePayEntitlement(withDataBinding(config));
};
