import React, { useMemo } from 'react';
import { View, Text, StyleSheet, ScrollView, Alert, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';
import { useNotes } from '../context/NotesContext';
import { Feather } from '@expo/vector-icons';
import SpringButton from '../components/SpringButton';
import * as Haptics from 'expo-haptics';

export default function NoteDetailScreen({ route, navigation }) {
  const { noteId } = route.params;
  const { notes, deleteNote } = useNotes();
  const { theme } = useTheme();
  const { t } = useLanguage();
  const styles = useMemo(() => getStyles(theme), [theme]);
  
  const note = notes.find(n => n.id === noteId);

  const handleDelete = () => {
    Alert.alert("Delete Note", "Are you sure you want to delete this journal entry?", [
      { text: t('cancel'), style: "cancel" },
      { text: t('delete'), style: "destructive", onPress: () => {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
        deleteNote(noteId);
        navigation.goBack();
      }}
    ]);
  };

  if (!note) return null;

  const getMoodEmoji = (mood) => {
    if (mood === 'happy') return '😃';
    if (mood === 'frustrated') return '😤';
    return '😐';
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.iconButton}>
          <Feather name="arrow-left" size={24} color={theme.colors.text} />
        </TouchableOpacity>
        
        <View style={styles.headerRight}>
          <SpringButton onPress={() => navigation.navigate('CreateEditNote', { noteId })}>
            <View style={[styles.iconButton, { marginRight: theme.spacing.s }]}>
              <Feather name="edit-2" size={22} color={theme.colors.textMuted} />
            </View>
          </SpringButton>
          <SpringButton onPress={handleDelete}>
            <View style={styles.iconButton}>
              <Feather name="trash-2" size={22} color={theme.colors.error} />
            </View>
          </SpringButton>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.metaContainer}>
            <Text style={styles.date}>{new Date(note.createdAt).toLocaleDateString()} at {new Date(note.createdAt).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</Text>
            <View style={styles.moodPill}>
                 <Text style={styles.moodEmoji}>{getMoodEmoji(note.mood)}</Text>
            </View>
        </View>
        
        <Text style={styles.title}>{note.title}</Text>
        <Text style={styles.content}>{note.content}</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const getStyles = (theme) => StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.background },
  header: { flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: theme.spacing.l, paddingVertical: theme.spacing.m },
  iconButton: { padding: theme.spacing.xs },
  headerRight: { flexDirection: 'row', alignItems: 'center' },
  scrollContent: { paddingHorizontal: theme.spacing.l, paddingTop: theme.spacing.m, paddingBottom: theme.spacing.xxl * 2 },
  metaContainer: { flexDirection: 'row', alignItems: 'center', marginBottom: theme.spacing.l },
  date: { ...theme.typography.caption, color: theme.colors.textMuted, marginRight: theme.spacing.m },
  moodPill: {
    backgroundColor: theme.colors.surface, borderWidth: 1, borderColor: theme.colors.border,
    borderRadius: theme.borderRadius.circular, paddingHorizontal: theme.spacing.s, paddingVertical: theme.spacing.xs,
  },
  moodEmoji: { fontSize: 14 },
  title: { ...theme.typography.title, marginBottom: theme.spacing.l, letterSpacing: -0.5 },
  content: { ...theme.typography.body, lineHeight: 26, color: theme.colors.text },
});
