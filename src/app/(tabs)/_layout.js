import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useLanguage } from '../../context/LanguageContext';
import { colors } from '../../theme';

function TabIcon({ name, color, size, focused }) {
  return <Ionicons name={focused ? name : `${name}-outline`} size={size} color={color} />;
}
const icon = (name) => {
  const renderIcon = (props) => <TabIcon name={name} {...props} />;
  renderIcon.displayName = `TabIcon(${name})`;
  return renderIcon;
};

export default function TabLayout() {
  const { t } = useLanguage();
  return (
    <Tabs
      screenOptions={{
        headerStyle: { backgroundColor: colors.dark },
        headerTintColor: colors.white,
        headerTitleStyle: { fontWeight: '700' },
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: '#8a8a8a',
        tabBarStyle: { backgroundColor: colors.dark, borderTopColor: colors.dark },
        tabBarLabelStyle: { fontSize: 11, fontWeight: '600' },
      }}
    >
      <Tabs.Screen name="index" options={{ title: t('Home'), headerShown: false, tabBarIcon: icon('home') }} />
      <Tabs.Screen name="programs" options={{ title: t('Programs'), tabBarIcon: icon('barbell') }} />
      <Tabs.Screen name="healthy" options={{ title: t('Healthy'), tabBarIcon: icon('nutrition') }} />
      <Tabs.Screen name="account" options={{ title: t('My Account'), tabBarIcon: icon('person') }} />
      <Tabs.Screen name="more" options={{ title: t('More'), tabBarIcon: icon('grid') }} />
    </Tabs>
  );
}
