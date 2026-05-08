import React, { createContext, useState, useContext, useEffect } from 'react';
import { LayoutAnimation, Platform, UIManager } from 'react-native';
import { initDB, getAllNotes, insertNote, updateNoteById, deleteNoteById } from '../database/db';

if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

const NotesContext = createContext({});

export const NotesProvider = ({ children }) => {
  const [notes, setNotes] = useState([]);
  const [dbReady, setDbReady] = useState(false);

  // Initialize DB and load notes on mount
  useEffect(() => {
    const setup = async () => {
      try {
        await initDB();
        const storedNotes = await getAllNotes();
        setNotes(storedNotes);
        setDbReady(true);
      } catch (e) {
        console.error('DB init error:', e);
        setDbReady(true); // still allow app to render
      }
    };
    setup();
  }, []);

  const addNote = async (title, content, mood) => {
    const id = Date.now().toString();
    const createdAt = new Date().toISOString();
    try {
      await insertNote(id, title, content, mood || 'neutral', createdAt);
      const newNote = { id, title, content, mood: mood || 'neutral', createdAt };
      LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
      setNotes(prev => [newNote, ...prev]);
    } catch (e) {
      console.error('addNote error:', e);
    }
  };

  const updateNote = async (id, title, content, mood) => {
    try {
      await updateNoteById(id, title, content, mood);
      LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
      setNotes(prev =>
        prev.map(n => (n.id === id ? { ...n, title, content, mood } : n))
      );
    } catch (e) {
      console.error('updateNote error:', e);
    }
  };

  const deleteNote = async (id) => {
    try {
      await deleteNoteById(id);
      LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
      setNotes(prev => prev.filter(n => n.id !== id));
    } catch (e) {
      console.error('deleteNote error:', e);
    }
  };

  return (
    <NotesContext.Provider value={{ notes, dbReady, addNote, updateNote, deleteNote }}>
      {children}
    </NotesContext.Provider>
  );
};

export const useNotes = () => useContext(NotesContext);
