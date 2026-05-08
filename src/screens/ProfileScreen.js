import React, { useMemo } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import { useNotes } from '../context/NotesContext';
import { Feather } from '@expo/vector-icons';
import SpringButton from '../components/SpringButton';

export default function ProfileScreen({ navigation }) {
  const { user, logout } = useAuth();
  const { notes } = useNotes();
  const { theme } = useTheme();
  const { t } = useLanguage();
  const styles = useMemo(() => getStyles(theme), [theme]);

  const happyNotes = notes.filter(n => n.mood === 'happy').length;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.iconButton}>
            <Feather name="arrow-left" size={24} color={theme.colors.text} />
          </TouchableOpacity>
          <Text style={styles.title}>{t('profile')}</Text>
        </View>
      </View>

      <View style={styles.userInfo}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{user?.email?.charAt(0).toUpperCase() || 'U'}</Text>
        </View>
        <Text style={styles.email}>{user?.email}</Text>
      </View>

      <View style={styles.statsContainer}>
        <View style={styles.statBox}>
          <Feather name="file-text" size={20} color={theme.colors.primary} style={styles.statIcon} />
          <Text style={styles.statNumber}>{notes.length}</Text>
          <Text style={styles.statLabel}>{t('totalJournals')}</Text>
        </View>
        
        <View style={styles.statBox}>
          <Feather name="smile" size={20} color={theme.colors.success} style={styles.statIcon} />
          <Text style={styles.statNumber}>{happyNotes}</Text>
          <Text style={styles.statLabel}>{t('happyDays')}</Text>
        </View>
      </View>

      <View style={styles.menuContainer}>
        <Text style={styles.menuTitle}>{t('preferences')}</Text>
        
        <SpringButton onPress={() => navigation.navigate('Settings')}>
          <View style={styles.menuItem}>
            <View style={styles.menuItemLeft}>
                <View style={[styles.menuIconBox, { backgroundColor: theme.colors.surface }]}>
                  <Feather name="settings" size={18} color={theme.colors.text} />
                </View>
                <Text style={styles.menuItemText}>{t('settingsTheme')}</Text>
            </View>
            <Feather name="chevron-right" size={20} color={theme.colors.textMuted} />
          </View>
        </SpringButton>
        
        <SpringButton onPress={logout}>
           <View style={[styles.menuItem, styles.logoutItem]}>
             <View style={styles.menuItemLeft}>
                <View style={[styles.menuIconBox, { backgroundColor: theme.colors.error + '1A' }]}>
                  <Feather name="log-out" size={18} color={theme.colors.error} />
                </View>
                <Text style={styles.logoutText}>{t('logout')}</Text>
            </View>
          </View>
        </SpringButton>
      </View>
    </SafeAreaView>
  );
}

const getStyles = (theme) => StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.background },
  header: { paddingHorizontal: theme.spacing.l, paddingVertical: theme.spacing.m },
  iconButton: { padding: theme.spacing.xs, marginRight: theme.spacing.m },
  title: { ...theme.typography.title },
  userInfo: { alignItems: 'center', paddingVertical: theme.spacing.xl },
  avatar: {
    width: 88, height: 88, borderRadius: 44, backgroundColor: theme.colors.primary,
    justifyContent: 'center', alignItems: 'center', marginBottom: theme.spacing.m,
    shadowColor: theme.colors.primary, shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2, shadowRadius: 8, elevation: 4,
  },
  avatarText: { color: theme.colors.background, fontSize: 36, fontWeight: '800' },
  email: { ...theme.typography.subtitle, color: theme.colors.text },
  statsContainer: {
    flexDirection: 'row', justifyContent: 'center', marginBottom: theme.spacing.xxl,
    gap: theme.spacing.m, paddingHorizontal: theme.spacing.l,
  },
  statBox: {
    flex: 1, alignItems: 'center', backgroundColor: theme.colors.surface,
    padding: theme.spacing.l, borderRadius: theme.borderRadius.medium,
    borderWidth: 1, borderColor: theme.colors.border,
  },
  statIcon: { marginBottom: theme.spacing.s },
  statNumber: { ...theme.typography.title, marginBottom: theme.spacing.xs },
  statLabel: { ...theme.typography.caption, color: theme.colors.textMuted },
  menuContainer: {
    flex: 1, backgroundColor: theme.colors.surface,
    borderTopLeftRadius: theme.borderRadius.large, borderTopRightRadius: theme.borderRadius.large,
    padding: theme.spacing.xl, paddingTop: theme.spacing.xxl, borderWidth: 1,
    borderColor: theme.colors.border, borderBottomWidth: 0,
  },
  menuTitle: {
    ...theme.typography.caption, textTransform: 'uppercase', color: theme.colors.textMuted,
    letterSpacing: 1, marginBottom: theme.spacing.m, marginLeft: theme.spacing.xs,
  },
  menuItem: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingVertical: theme.spacing.m,
  },
  menuItemLeft: { flexDirection: 'row', alignItems: 'center' },
  menuIconBox: {
    width: 36, height: 36, borderRadius: 8, justifyContent: 'center',
    alignItems: 'center', marginRight: theme.spacing.m,
  },
  menuItemText: { ...theme.typography.body, fontWeight: '600' },
  logoutItem: { marginTop: theme.spacing.s },
  logoutText: { ...theme.typography.body, fontWeight: '600', color: theme.colors.error },
});
