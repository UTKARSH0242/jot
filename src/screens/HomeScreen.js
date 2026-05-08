import React, { useState, useMemo, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../context/ThemeContext';
import { useNotes } from '../context/NotesContext';
import { useLanguage } from '../context/LanguageContext';
import { getRandomPrompt } from '../constants/prompts';
import { Feather, Ionicons } from '@expo/vector-icons';
import SpringButton from '../components/SpringButton';

export default function HomeScreen({ navigation }) {
  const { notes } = useNotes();
  const { theme } = useTheme();
  const { t } = useLanguage();
  const styles = useMemo(() => getStyles(theme), [theme]);
  const [dailyPrompt, setDailyPrompt] = useState('');

  useEffect(() => {
    setDailyPrompt(getRandomPrompt());
  }, []);

  const getMoodColor = (mood) => {
    switch(mood) {
      case 'happy': return theme.colors.success;
      case 'frustrated': return theme.colors.error;
      default: return theme.colors.border;
    }
  };

  const renderItem = ({ item }) => (
    <TouchableOpacity 
      style={[
        styles.card, 
        item.mood && item.mood !== 'neutral' ? { borderLeftColor: getMoodColor(item.mood), borderLeftWidth: 4 } : {}
      ]}
      onPress={() => navigation.navigate('NoteDetail', { noteId: item.id })}
    >
      <Text style={styles.cardTitle} numberOfLines={1}>{item.title}</Text>
      <Text style={styles.cardContent} numberOfLines={2}>{item.content}</Text>
      <Text style={styles.cardDate}>
        {new Date(item.createdAt).toLocaleDateString()}
      </Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.navigate('Profile')} style={styles.iconButton}>
          <Feather name="user" size={24} color={theme.colors.textMuted} />
        </TouchableOpacity>
        
        <Text style={styles.title}>Jot.</Text>
        
        <View style={styles.headerRight}>
          <TouchableOpacity onPress={() => navigation.navigate('Search')} style={styles.iconButton}>
            <Feather name="search" size={24} color={theme.colors.textMuted} />
          </TouchableOpacity>
        </View>
      </View>

      <FlatList
        data={notes}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
        <View style={styles.promptContainer}>
            <Text style={styles.promptHeader}>{t('promptHeader')}</Text>
            <SpringButton onPress={() => navigation.navigate('CreateEditNote', { initialTitle: dailyPrompt })}>
              <View style={styles.promptCard}>
                <Text style={styles.promptText}>"{dailyPrompt}"</Text>
                <Text style={styles.promptAction}>{t('answerPrompt')} <Feather name="arrow-right" size={12} color={theme.colors.primary} /></Text>
              </View>
            </SpringButton>
          </View>
        }
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Feather name="edit-3" size={48} color={theme.colors.border} style={{ marginBottom: theme.spacing.m }} />
            <Text style={styles.emptyText}>{t('noJournals')}</Text>
          </View>
        }
      />

      <SpringButton 
        style={[styles.fab, styles.fabSecondary]}
        onPress={() => navigation.navigate('Chatbot')}
      >
        <Ionicons name="sparkles" size={24} color={theme.colors.background} />
      </SpringButton>

      <SpringButton 
        style={[styles.fab, styles.fabPrimary]}
        onPress={() => navigation.navigate('CreateEditNote')}
      >
        <Feather name="plus" size={28} color={theme.colors.background} />
      </SpringButton>
    </SafeAreaView>
  );
}

const getStyles = (theme) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: theme.spacing.l,
    paddingTop: theme.spacing.m,
  },
  iconButton: {
    padding: theme.spacing.xs,
  },
  title: {
    ...theme.typography.title,
    letterSpacing: -1,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  listContainer: {
    paddingHorizontal: theme.spacing.l,
    paddingBottom: theme.spacing.xxl * 3,
  },
  promptContainer: {
    marginBottom: theme.spacing.xl,
  },
  promptHeader: {
    ...theme.typography.caption,
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: theme.spacing.s,
    marginTop: theme.spacing.m,
  },
  promptCard: {
    backgroundColor: theme.colors.surface,
    padding: theme.spacing.l,
    borderRadius: theme.borderRadius.medium,
    borderWidth: 1,
    borderColor: theme.colors.primary + '40', // 40 hex opacity
    borderStyle: 'dashed',
  },
  promptText: {
    ...theme.typography.subtitle,
    fontStyle: 'italic',
    lineHeight: 24,
    marginBottom: theme.spacing.s,
  },
  promptAction: {
    ...theme.typography.caption,
    color: theme.colors.primary,
    fontWeight: '700',
  },
  card: {
    backgroundColor: theme.colors.surface,
    padding: theme.spacing.l,
    borderRadius: theme.borderRadius.medium,
    marginBottom: theme.spacing.m,
    borderWidth: 1,
    borderColor: theme.colors.border,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.03,
    shadowRadius: 8,
    elevation: 2,
  },
  cardTitle: {
    ...theme.typography.subtitle,
    marginBottom: theme.spacing.xs,
  },
  cardContent: {
    ...theme.typography.body,
    color: theme.colors.textMuted,
    marginBottom: theme.spacing.m,
    lineHeight: 22,
  },
  cardDate: {
    ...theme.typography.caption,
    color: theme.colors.textMuted,
    fontWeight: '600',
  },
  emptyContainer: {
    padding: theme.spacing.xl,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: theme.spacing.xxl,
  },
  emptyText: {
    ...theme.typography.body,
    color: theme.colors.textMuted,
  },
  fabPrimary: {
    position: 'absolute',
    bottom: theme.spacing.xl,
    right: theme.spacing.l,
    backgroundColor: theme.colors.primary,
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: theme.colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 6,
  },
  fabSecondary: {
    position: 'absolute',
    bottom: theme.spacing.xl,
    left: theme.spacing.l,
    backgroundColor: theme.colors.text,
    width: 52,
    height: 52,
    borderRadius: 26,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: theme.colors.text,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 6,
  },
});
