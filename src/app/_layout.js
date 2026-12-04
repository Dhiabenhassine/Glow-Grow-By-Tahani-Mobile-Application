import { useEffect } from 'react';
import { I18nManager } from 'react-native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import * as SplashScreen from 'expo-splash-screen';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import {
  useFonts,
  Poppins_400Regular,
  Poppins_400Regular_Italic,
  Poppins_500Medium,
  Poppins_600SemiBold,
  Poppins_700Bold,
  Poppins_800ExtraBold,
  Poppins_800ExtraBold_Italic,
} from '@expo-google-fonts/poppins';
import { LanguageProvider, useLanguage } from '../context/LanguageContext';
import { AuthProvider, useAuth } from '../context/AuthContext';
import { colors } from '../theme';
import { LABELS } from '../i18n/services';

// The app mirrors itself for Arabic (see LanguageContext), so keep the system layout LTR.
I18nManager.allowRTL(false);
I18nManager.forceRTL(false);

SplashScreen.preventAutoHideAsync().catch(() => {});
SplashScreen.setOptions({ duration: 400, fade: true });

function RootStack() {
  const { t, ready, language } = useLanguage();
  const serviceLabels = LABELS[language] ?? LABELS.en;
  const { restoring } = useAuth();
  // Same font as the website (Poppins); a font error falls back to the system font.
  const [fontsLoaded, fontError] = useFonts({
    Poppins_400Regular,
    Poppins_400Regular_Italic,
    Poppins_500Medium,
    Poppins_600SemiBold,
    Poppins_700Bold,
    Poppins_800ExtraBold,
    Poppins_800ExtraBold_Italic,
  });
  const fontsDone = fontsLoaded || !!fontError;

  useEffect(() => {
    if (ready && !restoring && fontsDone) SplashScreen.hideAsync().catch(() => {});
  }, [ready, restoring, fontsDone]);

  if (!ready || restoring || !fontsDone) return null; // splash screen stays visible

  return (
    <>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: colors.dark },
          headerTintColor: colors.white,
          headerTitleStyle: { fontWeight: '700' },
          headerBackButtonDisplayMode: 'minimal',
          contentStyle: { backgroundColor: colors.background },
        }}
      >
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="category/[id]" options={{ title: t('Packages') }} />
        <Stack.Screen name="pack/[id]" options={{ title: t('Package Details') }} />
        <Stack.Screen name="course/[id]" options={{ title: t('Course Lessons') }} />
        <Stack.Screen name="lesson" options={{ title: t('Lessons'), presentation: 'fullScreenModal' }} />
        <Stack.Screen name="healthy/[id]" options={{ title: t('Healthy Package Details') }} />
        <Stack.Screen name="login" options={{ headerShown: false, presentation: 'fullScreenModal' }} />
        <Stack.Screen name="about" options={{ title: t('About Us') }} />
        <Stack.Screen name="services" options={{ title: serviceLabels.services }} />
        <Stack.Screen name="services-details" options={{ title: serviceLabels.details }} />
        <Stack.Screen name="contact" options={{ title: t('Contact Us') }} />
        <Stack.Screen name="appointment" options={{ title: t('Appointment') }} />
        <Stack.Screen name="bmi" options={{ title: t('Weight Calculator') }} />
        <Stack.Screen name="checkout" options={{ title: t('Secure payment') }} />
      </Stack>
    </>
  );
}

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <LanguageProvider>
        <AuthProvider>
          <RootStack />
        </AuthProvider>
      </LanguageProvider>
    </SafeAreaProvider>
  );
}
