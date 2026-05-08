import React, { useState, useMemo } from 'react';
import { View, Text, StyleSheet, TextInput, FlatList, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../context/ThemeContext';
import { useNotes } from '../context/NotesContext';
import { Feather } from '@expo/vector-icons';

export default function SearchScreen({ navigation }) {
  const [query, setQuery] = useState('');
  const { notes } = useNotes();
  const { theme } = useTheme();
  const styles = useMemo(() => getStyles(theme), [theme]);

  const filteredNotes = notes.filter(note => 
    note.title.toLowerCase().includes(query.toLowerCase()) || 
    note.content.toLowerCase().includes(query.toLowerCase())
  );

  const renderItem = ({ item }) => (
    <TouchableOpacity 
      style={styles.card}
      onPress={() => navigation.navigate('NoteDetail', { noteId: item.id })}
    >
      <Text style={styles.cardTitle} numberOfLines={1}>{item.title}</Text>
      <Text style={styles.cardContent} numberOfLines={2}>{item.content}</Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Feather name="arrow-left" size={24} color={theme.colors.text} />
        </TouchableOpacity>
        
        <View style={styles.searchContainer}>
            <Feather name="search" size={20} color={theme.colors.textMuted} style={styles.searchIcon} />
            <TextInput
            style={styles.searchInput}
            placeholder="Search notes..."
            placeholderTextColor={theme.colors.textMuted}
            value={query}
            onChangeText={setQuery}
            autoFocus
            />
            {query.length > 0 && (
                <TouchableOpacity onPress={() => setQuery('')} style={styles.clearButton}>
                    <Feather name="x-circle" size={18} color={theme.colors.textMuted} />
                </TouchableOpacity>
            )}
        </View>
      </View>

      {query.length > 0 ? (
        <FlatList
          data={filteredNotes}
          keyExtractor={item => item.id}
          renderItem={renderItem}
          contentContainerStyle={styles.listContainer}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
                <Feather name="search" size={48} color={theme.colors.border} style={{ marginBottom: theme.spacing.m }} />
                <Text style={styles.emptyText}>No matching notes found.</Text>
            </View>
          }
        />
      ) : (
          <View style={styles.emptyContainer}>
             <Feather name="file-text" size={48} color={theme.colors.border} style={{ marginBottom: theme.spacing.m }} />
             <Text style={styles.emptyText}>Start typing to search your journals.</Text>
          </View>
      )}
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
    alignItems: 'center',
    padding: theme.spacing.m,
    paddingHorizontal: theme.spacing.l,
  },
  backButton: {
    marginRight: theme.spacing.m,
    padding: theme.spacing.xs,
  },
  searchContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.circular,
    borderWidth: 1,
    borderColor: theme.colors.border,
    paddingHorizontal: theme.spacing.m,
  },
  searchIcon: {
    marginRight: theme.spacing.s,
  },
  searchInput: {
    flex: 1,
    paddingVertical: theme.spacing.m,
    ...theme.typography.body,
    color: theme.colors.text,
  },
  clearButton: {
    padding: theme.spacing.xs,
  },
  listContainer: {
    paddingHorizontal: theme.spacing.l,
    paddingBottom: theme.spacing.xxl,
  },
  card: {
    paddingVertical: theme.spacing.l,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },
  cardTitle: {
    ...theme.typography.subtitle,
    marginBottom: theme.spacing.xs,
  },
  cardContent: {
    ...theme.typography.body,
    color: theme.colors.textMuted,
    lineHeight: 22,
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
    textAlign: 'center',
  },
});
