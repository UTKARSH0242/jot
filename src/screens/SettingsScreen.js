import React, { useMemo } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Switch, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';
import { Feather } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';

export default function SettingsScreen({ navigation }) {
  const { theme, toggleTheme } = useTheme();
  const { language, setAppLanguage, t } = useLanguage();
  const styles = useMemo(() => getStyles(theme), [theme]);

  const handleToggleTheme = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    toggleTheme();
  };

  const handleLanguageChange = (lang) => {
    if(language === lang) return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setAppLanguage(lang);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.iconButton}>
          <Feather name="arrow-left" size={24} color={theme.colors.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{t('settingsTheme')}</Text>
        <View style={{ width: 40 }} /> 
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>{t('visuals')}</Text>
          
          <View style={styles.settingRow}>
            <View style={styles.settingRowLeft}>
                <Feather name={theme.isDarkMode ? "moon" : "sun"} size={20} color={theme.colors.primary} style={styles.settingIcon} />
                <View>
                  <Text style={styles.settingLabel}>{t('darkMode')}</Text>
                  <Text style={styles.settingDescription}>{theme.isDarkMode ? t('switchToLight') : t('switchToDark')}</Text>
                </View>
            </View>
            <Switch
              value={theme.isDarkMode}
              onValueChange={handleToggleTheme}
              trackColor={{ false: theme.colors.border, true: theme.colors.primary }}
              thumbColor={theme.isDarkMode ? theme.colors.background : theme.colors.surface}
            />
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>{t('localization')}</Text>
          
          <View style={styles.settingBox}>
            <View style={styles.settingRowLeft}>
                <Feather name="globe" size={20} color={theme.colors.primary} style={styles.settingIcon} />
                <View>
                  <Text style={styles.settingLabel}>{t('language')}</Text>
                  <Text style={styles.settingDescription}>{language.toUpperCase()}</Text>
                </View>
            </View>
            
            <View style={styles.langSelector}>
              <TouchableOpacity onPress={() => handleLanguageChange('en')} style={[styles.langBtn, language === 'en' && styles.langBtnActive]}>
                <Text style={[styles.langBtnText, language === 'en' && styles.langBtnTextActive]}>EN</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => handleLanguageChange('es')} style={[styles.langBtn, language === 'es' && styles.langBtnActive]}>
                <Text style={[styles.langBtnText, language === 'es' && styles.langBtnTextActive]}>ES</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => handleLanguageChange('hi')} style={[styles.langBtn, language === 'hi' && styles.langBtnActive]}>
                <Text style={[styles.langBtnText, language === 'hi' && styles.langBtnTextActive]}>HI</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>{t('about')}</Text>
          <View style={styles.settingBox}>
            <View style={styles.settingRowLeft}>
                <Feather name="info" size={20} color={theme.colors.textMuted} style={styles.settingIcon} />
                <Text style={styles.settingLabel}>{t('appVersion')}</Text>
            </View>
            <Text style={styles.settingValue}>1.0.4 (V6 Multi)</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const getStyles = (theme) => StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.background },
  header: {
    flexDirection: 'row', justifyContent: 'space-between',
    alignItems: 'center', paddingHorizontal: theme.spacing.l, paddingVertical: theme.spacing.m,
  },
  iconButton: { padding: theme.spacing.xs },
  headerTitle: { ...theme.typography.subtitle, fontWeight: '700' },
  section: { marginTop: theme.spacing.xl, paddingHorizontal: theme.spacing.l },
  sectionTitle: {
    ...theme.typography.caption, textTransform: 'uppercase', color: theme.colors.textMuted,
    letterSpacing: 1, marginBottom: theme.spacing.m,
  },
  settingRow: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    backgroundColor: theme.colors.surface, padding: theme.spacing.l,
    borderRadius: theme.borderRadius.medium, borderWidth: 1, borderColor: theme.colors.border,
    marginBottom: theme.spacing.m,
  },
  settingBox: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    backgroundColor: theme.colors.surface, padding: theme.spacing.l, paddingVertical: theme.spacing.m,
    borderRadius: theme.borderRadius.medium, borderWidth: 1, borderColor: theme.colors.border,
    marginBottom: theme.spacing.m,
  },
  settingRowLeft: { flexDirection: 'row', alignItems: 'center' },
  settingIcon: { marginRight: theme.spacing.m },
  settingLabel: { ...theme.typography.body, fontWeight: '600' },
  settingDescription: { ...theme.typography.caption, color: theme.colors.textMuted, marginTop: 2 },
  settingValue: { ...theme.typography.body, color: theme.colors.textMuted },
  langSelector: { flexDirection: 'row', backgroundColor: theme.colors.background, borderRadius: theme.borderRadius.circular, padding: 4, borderWidth: 1, borderColor: theme.colors.border },
  langBtn: { paddingVertical: 6, paddingHorizontal: 12, borderRadius: theme.borderRadius.circular },
  langBtnActive: { backgroundColor: theme.colors.primary },
  langBtnText: { ...theme.typography.caption, fontWeight: '600', color: theme.colors.textMuted },
  langBtnTextActive: { color: theme.colors.background },
});
