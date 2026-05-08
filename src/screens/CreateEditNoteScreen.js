import React, { useState, useEffect, useMemo } from 'react';
import { View, TextInput, StyleSheet, TouchableOpacity, Text, KeyboardAvoidingView, Platform, Alert, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';
import { useNotes } from '../context/NotesContext';
import { getRandomPrompt } from '../constants/prompts';
import { Feather, Ionicons } from '@expo/vector-icons';
import SpringButton from '../components/SpringButton';
import * as Haptics from 'expo-haptics';

export default function CreateEditNoteScreen({ route, navigation }) {
  const { noteId, initialTitle } = route.params || {};
  const { notes, addNote, updateNote } = useNotes();
  const { theme } = useTheme();
  const { t } = useLanguage();
  const styles = useMemo(() => getStyles(theme), [theme]);
  
  const [title, setTitle] = useState(initialTitle || '');
  const [content, setContent] = useState('');
  const [mood, setMood] = useState('neutral');

  const MOODS = [
    { id: 'happy', label: t('happy'), color: theme.colors.success },
    { id: 'neutral', label: t('neutral'), color: theme.colors.textMuted },
    { id: 'frustrated', label: t('frustrated'), color: theme.colors.error },
  ];

  useEffect(() => {
    if (noteId) {
      const existingNote = notes.find(n => n.id === noteId);
      if (existingNote) {
        setTitle(existingNote.title);
        setContent(existingNote.content);
        setMood(existingNote.mood || 'neutral');
      }
    }
  }, [noteId]);

  const handleSave = () => {
    if (!title.trim() && !content.trim()) {
      Alert.alert('Empty Note', t('emptyNoteAlert'));
      return;
    }
    
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);

    if (noteId) {
      updateNote(noteId, title, content, mood);
    } else {
      addNote(title, content, mood);
    }
    
    navigation.goBack();
  };

  const handleBurn = () => {
    if (!content.trim() && !title.trim()) return;
    
    Alert.alert(
      t('burnAlertTitle'),
      t('burnAlertBody'),
      [
        { text: t('cancel'), style: "cancel" },
        { 
          text: t('burn'), 
          style: "destructive", 
          onPress: () => {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
            setTitle('');
            setContent('');
            setMood('neutral');
            Alert.alert(t('destroyed'), t('destroyedBody'));
            if (noteId) {
                navigation.goBack();
            }
          }
        }
      ]
    );
  };

  const handleInspire = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setTitle(getRandomPrompt());
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView 
        style={styles.keyboardView} 
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.iconButton}>
            <Feather name="x" size={24} color={theme.colors.textMuted} />
          </TouchableOpacity>
          
          <View style={styles.headerRight}>
            <TouchableOpacity onPress={handleBurn} style={[styles.iconButton, { marginRight: theme.spacing.s }]}>
              <Ionicons name="flame-outline" size={24} color={theme.colors.error} />
            </TouchableOpacity>
            
            <SpringButton onPress={handleSave}>
              <View style={styles.saveButton}>
                <Feather name="check" size={20} color={theme.colors.background} style={{ marginRight: 4 }} />
                <Text style={styles.saveButtonText}>{t('save')}</Text>
              </View>
            </SpringButton>
          </View>
        </View>

        <ScrollView style={styles.inputContainer} showsVerticalScrollIndicator={false}>
          <View style={styles.moodSelector}>
            {MOODS.map(m => (
              <SpringButton key={m.id} onPress={() => setMood(m.id)}>
                <View 
                  style={[
                    styles.moodChip, 
                    mood === m.id && { backgroundColor: m.color + '1A', borderColor: m.color }
                  ]}
                >
                  <Text style={[styles.moodLabel, mood === m.id && { color: m.color, fontWeight: '600' }]}>{m.label}</Text>
                </View>
              </SpringButton>
            ))}
          </View>

          <View style={styles.inspireContainer}>
             <SpringButton onPress={handleInspire}>
               <View style={styles.inspireButton}>
                 <Ionicons name="sparkles" size={14} color={theme.colors.primary} style={{ marginRight: 4 }} />
                 <Text style={styles.inspireLabel}>{t('inspireMe')}</Text>
               </View>
             </SpringButton>
          </View>

          <TextInput
            style={styles.titleInput}
            placeholder={t('noteTitlePlaceholder')}
            value={title}
            onChangeText={setTitle}
            maxLength={100}
            placeholderTextColor={theme.colors.textMuted}
          />
          <TextInput
            style={styles.contentInput}
            placeholder={t('startWritingPlaceholder')}
            value={content}
            onChangeText={setContent}
            multiline
            textAlignVertical="top"
            placeholderTextColor={theme.colors.textMuted}
          />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const getStyles = (theme) => StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.background },
  keyboardView: { flex: 1 },
  header: {
    flexDirection: 'row', justifyContent: 'space-between',
    alignItems: 'center', paddingHorizontal: theme.spacing.l, paddingVertical: theme.spacing.m,
  },
  iconButton: { padding: theme.spacing.xs },
  headerRight: { flexDirection: 'row', alignItems: 'center' },
  saveButton: {
    backgroundColor: theme.colors.primary, flexDirection: 'row', alignItems: 'center',
    paddingVertical: theme.spacing.s, paddingHorizontal: theme.spacing.m, borderRadius: theme.borderRadius.circular,
  },
  saveButtonText: { ...theme.typography.caption, fontWeight: '700', color: theme.colors.background },
  inputContainer: { flex: 1, paddingHorizontal: theme.spacing.l },
  moodSelector: { flexDirection: 'row', marginBottom: theme.spacing.m, gap: theme.spacing.s, flexWrap: 'wrap' },
  moodChip: {
    paddingVertical: theme.spacing.s, paddingHorizontal: theme.spacing.m,
    borderRadius: theme.borderRadius.circular, borderWidth: 1, borderColor: theme.colors.border,
    backgroundColor: theme.colors.surface, marginBottom: theme.spacing.xs,
  },
  moodLabel: { ...theme.typography.caption, fontSize: 13, color: theme.colors.textMuted },
  inspireContainer: { marginBottom: theme.spacing.l, alignItems: 'flex-start' },
  inspireButton: {
    flexDirection: 'row', alignItems: 'center', paddingVertical: theme.spacing.xs, paddingHorizontal: theme.spacing.m,
    borderRadius: theme.borderRadius.circular, backgroundColor: theme.colors.surface, borderWidth: 1, borderColor: theme.colors.primary + '40',
  },
  inspireLabel: { ...theme.typography.caption, color: theme.colors.primary, fontWeight: '600' },
  titleInput: { ...theme.typography.title, marginBottom: theme.spacing.m },
  contentInput: { ...theme.typography.body, minHeight: 400, lineHeight: 26, paddingBottom: theme.spacing.xxl },
});
