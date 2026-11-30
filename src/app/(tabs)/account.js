import { useCallback, useState } from 'react';
import { Alert, RefreshControl, StyleSheet, View } from 'react-native';
import { router, useFocusEffect } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useLanguage } from '../../context/LanguageContext';
import { useAuth } from '../../context/AuthContext';
import { api, idOf } from '../../lib/api';
import { Badge, Button, Card, ErrorState, Input, Loading, Row, Screen, T } from '../../components/ui';
import { colors, radius, spacing } from '../../theme';

const STRONG = (p) => p.length >= 15 && /[A-Z]/.test(p) && /[^A-Za-z0-9]/.test(p);

export default function Account() {
  const { t } = useLanguage();
  const { isLoggedIn, logout, setUser } = useAuth();
  const [me, setMe] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [editing, setEditing] = useState(null); // 'name' | 'password' | null
  const [nameDraft, setNameDraft] = useState('');
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState(null);

  const load = useCallback(
    async (mode = 'load') => {
      if (!isLoggedIn) return;
      if (mode === 'refresh') setRefreshing(true);
      else setLoading(true);
      setError(null);
      try {
        setMe(await api('/users/me', { auth: true }));
      } catch (e) {
        setError(e);
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    [isLoggedIn]
  );

  useFocusEffect(
    useCallback(() => {
      load();
    }, [load])
  );

  if (!isLoggedIn) {
    return (
      <Screen contentStyle={styles.guest}>
        <View style={styles.avatar}>
          <Ionicons name="person" size={40} color={colors.black} />
        </View>
        <T variant="h2" center style={{ marginTop: spacing.lg }}>{t('Connect To Your Account')}</T>
        <T center style={{ color: colors.muted, marginVertical: spacing.md }}>
          {t('Log in to see your subscriptions and watch your courses.')}
        </T>
        <Button title={t('Login')} icon="log-in" onPress={() => router.push('/login')} style={{ alignSelf: 'stretch' }} />
      </Screen>
    );
  }
  if (loading && !me) return <Loading label={t('Loading profile...')} />;
  if (error && !me) return <ErrorState message={error.message} onRetry={() => load()} />;

  const user = me?.user || {};
  const subs = me?.subscriptions || [];

  const saveName = async () => {
    if (!nameDraft.trim()) return setNotice({ ok: false, text: t('Value cannot be empty') });
    setSaving(true);
    try {
      await api('/users/me/update-profile', { method: 'PUT', auth: true, body: { name: nameDraft.trim() } });
      setUser((u) => ({ ...(u || {}), name: nameDraft.trim() }));
      setNotice({ ok: true, text: t('Profile updated successfully.') });
      setEditing(null);
      load('refresh');
    } catch (e) {
      setNotice({ ok: false, text: e.message || t('Failed to update profile') });
    } finally {
      setSaving(false);
    }
  };

  const savePassword = async () => {
    if (!oldPassword || !newPassword) return setNotice({ ok: false, text: t('Both old and new passwords are required.') });
    if (!STRONG(newPassword)) {
      return setNotice({ ok: false, text: t('New password must be at least 15 characters, include 1 uppercase letter and 1 symbol.') });
    }
    setSaving(true);
    try {
      await api('/users/me/update-password', { method: 'PUT', auth: true, body: { oldPassword, newPassword } });
      setNotice({ ok: true, text: t('Password updated successfully.') });
      setEditing(null);
      setOldPassword('');
      setNewPassword('');
    } catch (e) {
      setNotice({ ok: false, text: e.message || t('Failed to update password') });
    } finally {
      setSaving(false);
    }
  };

  const confirmLogout = () =>
    Alert.alert(t('Logout'), t('Logout from your account'), [
      { text: t('Cancel'), style: 'cancel' },
      { text: t('Logout'), style: 'destructive', onPress: logout },
    ]);

  return (
    <Screen refreshControl={<RefreshControl refreshing={refreshing} onRefresh={() => load('refresh')} tintColor={colors.primary} />}>
      {/* Profile */}
      <Card>
        <Row>
          <View style={styles.avatarSmall}>
            <T center style={{ fontWeight: '800', fontSize: 20 }}>{(user.name || user.email || '?').charAt(0).toUpperCase()}</T>
          </View>
          <View style={{ flex: 1, marginHorizontal: spacing.md }}>
            <T variant="h3">{user.name}</T>
            <T variant="small">{user.email}</T>
            {user.created_at ? (
              <T variant="small">{`${t('Member Since')}: ${new Date(user.created_at).toLocaleDateString()}`}</T>
            ) : null}
          </View>
        </Row>

        {notice ? (
          <T style={{ marginTop: spacing.md, color: notice.ok ? colors.success : colors.danger }} accessibilityLiveRegion="polite">
            {notice.text}
          </T>
        ) : null}

        {editing === 'name' ? (
          <View style={{ marginTop: spacing.md }}>
            <Input label={t('Full Name')} value={nameDraft} onChangeText={setNameDraft} autoFocus />
            <Row style={{ gap: spacing.sm }}>
              <Button title={t('Save')} onPress={saveName} loading={saving} style={{ flex: 1 }} />
              <Button title={t('Cancel')} variant="outline" onPress={() => setEditing(null)} style={{ flex: 1 }} />
            </Row>
          </View>
        ) : editing === 'password' ? (
          <View style={{ marginTop: spacing.md }}>
            <Input label={t('Old password')} value={oldPassword} onChangeText={setOldPassword} secureTextEntry autoCapitalize="none" />
            <Input label={t('New password')} value={newPassword} onChangeText={setNewPassword} secureTextEntry autoCapitalize="none" />
            <T variant="small" style={{ marginBottom: spacing.md }}>
              {`${t('15 chars')} · ${t('1 uppercase')} · ${t('1 symbol')}`}
            </T>
            <Row style={{ gap: spacing.sm }}>
              <Button title={t('Save')} onPress={savePassword} loading={saving} style={{ flex: 1 }} />
              <Button title={t('Cancel')} variant="outline" onPress={() => setEditing(null)} style={{ flex: 1 }} />
            </Row>
          </View>
        ) : (
          <Row style={{ gap: spacing.sm, marginTop: spacing.md }}>
            <Button
              title={t('Edit name')}
              variant="outline"
              icon="create-outline"
              style={{ flex: 1, paddingHorizontal: spacing.sm }}
              onPress={() => {
                setNotice(null);
                setNameDraft(user.name || '');
                setEditing('name');
              }}
            />
            <Button
              title={t('Edit password')}
              variant="outline"
              icon="key-outline"
              style={{ flex: 1, paddingHorizontal: spacing.sm }}
              onPress={() => {
                setNotice(null);
                setEditing('password');
              }}
            />
          </Row>
        )}
      </Card>

      {/* Subscriptions */}
      <T variant="h3" style={{ marginTop: spacing.lg, marginBottom: spacing.md }}>{t('Active Subscriptions')}</T>
      {subs.length === 0 ? (
        <Card>
          <T variant="small">{t("You don't have any active subscriptions.")}</T>
          <Button title={t('Browse Categories')} style={{ marginTop: spacing.md }} onPress={() => router.navigate('/programs')} />
        </Card>
      ) : (
        subs.map((s) => {
          const isPack = !!s.pack_id;
          const title = isPack ? s.pack?.name : s.package?.name || t('Healthy Package');
          const open = () => {
            if (isPack) router.push({ pathname: '/pack/[id]', params: { id: idOf(s.pack) || s.pack_id } });
            else if (s.package_id) router.push({ pathname: '/healthy/[id]', params: { id: s.package_id } });
            else router.navigate('/healthy');
          };
          return (
            <Card key={s._id} onPress={open} accessibilityLabel={title}>
              <Row style={{ justifyContent: 'space-between' }}>
                <View style={{ flex: 1 }}>
                  <T style={{ fontWeight: '700' }}>{title}</T>
                  {s.plan ? <T variant="small">{`${t('Plan:')} ${t(s.plan)}`}</T> : null}
                  {s.current_period_end ? (
                    <T variant="small">{`${t('Active until:')} ${new Date(s.current_period_end).toLocaleDateString()}`}</T>
                  ) : null}
                </View>
                <Badge text={t('Subscription')} tone="green" />
              </Row>
            </Card>
          );
        })
      )}

      <Button title={t('🚪 Logout')} variant="dark" onPress={confirmLogout} style={{ marginTop: spacing.xl }} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  guest: { flexGrow: 1, alignItems: 'center', justifyContent: 'center', padding: spacing.xl },
  avatar: {
    width: 84,
    height: 84,
    borderRadius: radius.pill,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarSmall: {
    width: 52,
    height: 52,
    borderRadius: radius.pill,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
