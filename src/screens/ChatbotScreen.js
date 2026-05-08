import React, { useState, useRef, useEffect, useMemo } from 'react';
import { View, Text, StyleSheet, TextInput, FlatList, KeyboardAvoidingView, Platform, ActivityIndicator, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { Feather, Ionicons } from '@expo/vector-icons';
import SpringButton from '../components/SpringButton';

const API_KEY = "AIzaSyAzCxiR7Geq2VuR4zR3KdnBG6J0BCKA8sk";
const genAI = new GoogleGenerativeAI(API_KEY);
const model = genAI.getGenerativeModel({ 
  model: "gemini-2.5-flash",
  systemInstruction: "You are JotBot, an empathetic and insightful AI Journaling Assistant. You help the user explore their thoughts, offer creative journaling prompts, and listen when they vent. Keep responses incredibly concise, warm, format with markdown, and act like a thoughtful counselor.",
});

export default function ChatbotScreen({ navigation }) {
  const { theme } = useTheme();
  const { t } = useLanguage();
  const styles = useMemo(() => getStyles(theme), [theme]);
  
  const [messages, setMessages] = useState([
    { id: '1', role: 'model', text: 'Hello! I am your AI journaling assistant 🤖.\nWhat is on your mind today? Are you looking for a prompt or just want to chat?' }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const flatListRef = useRef(null);

  const chatSessionRef = useRef(null);
  
  useEffect(() => {
     chatSessionRef.current = model.startChat({ history: [] });
  }, []);

  const handleSend = async () => {
    if (!inputText.trim() || isTyping) return;

    const userMessage = { id: Date.now().toString(), role: 'user', text: inputText };
    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setIsTyping(true);

    try {
      const result = await chatSessionRef.current.sendMessage(userMessage.text);
      const responseText = result.response.text();
      const botMessage = { id: (Date.now() + 1).toString(), role: 'model', text: responseText };
      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      const errorMessage = { id: (Date.now() + 1).toString(), role: 'model', text: "Sorry, I'm having trouble connecting right now. Try again later!" };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsTyping(false);
    }
  };

  const renderBubble = ({ item }) => {
    const isUser = item.role === 'user';
    return (
      <View style={[styles.bubbleWrapper, isUser ? styles.bubbleWrapperUser : styles.bubbleWrapperModel]}>
        <View style={[styles.bubble, isUser ? styles.bubbleUser : styles.bubbleModel]}>
          <Text style={[styles.bubbleText, isUser ? styles.bubbleTextUser : styles.bubbleTextModel]}>{item.text}</Text>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.iconButton}>
           <Feather name="arrow-left" size={24} color={theme.colors.text} />
        </TouchableOpacity>
        <View style={styles.headerTitleContainer}>
            <Ionicons name="sparkles" size={20} color={theme.colors.primary} style={{ marginRight: 8 }} />
            <Text style={styles.headerTitle}>{t('jotbot')}</Text>
        </View>
        <View style={{ width: 40 }}/>
      </View>

      <KeyboardAvoidingView 
        style={styles.chatContainer} 
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <FlatList
          ref={flatListRef}
          data={messages}
          keyExtractor={item => item.id}
          renderItem={renderBubble}
          contentContainerStyle={styles.listContent}
          onContentSizeChange={() => flatListRef.current?.scrollToEnd({ animated: true })}
          showsVerticalScrollIndicator={false}
        />
        
        {isTyping && (
          <View style={styles.typingIndicator}>
             <ActivityIndicator size="small" color={theme.colors.primary} />
             <Text style={styles.typingText}>{t('jotbotTyping')}</Text>
          </View>
        )}

        <View style={styles.inputArea}>
          <TextInput
            style={styles.input}
            placeholder={t('typeMessage')}
            placeholderTextColor={theme.colors.textMuted}
            value={inputText}
            onChangeText={setInputText}
            multiline
          />
          <SpringButton onPress={handleSend} disabled={!inputText.trim()}>
            <View style={[styles.sendButton, !inputText.trim() && { opacity: 0.5 }]}>
              <Feather name="send" size={20} color={theme.colors.background} />
            </View>
          </SpringButton>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const getStyles = (theme) => StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.background },
  header: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: theme.spacing.l, paddingVertical: theme.spacing.m,
    borderBottomWidth: 1, borderBottomColor: theme.colors.border, backgroundColor: theme.colors.surface,
  },
  iconButton: { padding: theme.spacing.xs },
  headerTitleContainer: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: theme.colors.primary + '1A',
    paddingHorizontal: theme.spacing.m, paddingVertical: theme.spacing.xs, borderRadius: theme.borderRadius.circular,
  },
  headerTitle: { ...theme.typography.subtitle, fontWeight: '700', color: theme.colors.primary },
  chatContainer: { flex: 1 },
  listContent: { padding: theme.spacing.m },
  bubbleWrapper: { marginVertical: theme.spacing.xs, flexDirection: 'row' },
  bubbleWrapperUser: { justifyContent: 'flex-end' },
  bubbleWrapperModel: { justifyContent: 'flex-start' },
  bubble: { maxWidth: '80%', padding: theme.spacing.m, borderRadius: theme.borderRadius.large },
  bubbleUser: { backgroundColor: theme.colors.primary, borderBottomRightRadius: 4 },
  bubbleModel: { backgroundColor: theme.colors.surface, borderWidth: 1, borderColor: theme.colors.border, borderBottomLeftRadius: 4 },
  bubbleText: { ...theme.typography.body, lineHeight: 22 },
  bubbleTextUser: { color: theme.colors.background },
  bubbleTextModel: { color: theme.colors.text },
  typingIndicator: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: theme.spacing.l, marginBottom: theme.spacing.s },
  typingText: { ...theme.typography.caption, color: theme.colors.textMuted, marginLeft: theme.spacing.s, fontStyle: 'italic' },
  inputArea: {
    flexDirection: 'row', padding: theme.spacing.m, paddingBottom: Platform.OS === 'ios' ? theme.spacing.xl : theme.spacing.m,
    borderTopWidth: 1, borderTopColor: theme.colors.border, backgroundColor: theme.colors.surface, alignItems: 'flex-end',
  },
  input: {
    flex: 1, ...theme.typography.body, color: theme.colors.text, backgroundColor: theme.colors.background,
    borderRadius: theme.borderRadius.large, paddingHorizontal: theme.spacing.l, paddingTop: 14, paddingBottom: 14,
    maxHeight: 120, borderWidth: 1, borderColor: theme.colors.border,
  },
  sendButton: {
    marginLeft: theme.spacing.m, backgroundColor: theme.colors.primary, width: 48, height: 48,
    borderRadius: 24, justifyContent: 'center', alignItems: 'center', marginBottom: 2,
    shadowColor: theme.colors.primary, shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.3, shadowRadius: 4, elevation: 3,
  },
});
