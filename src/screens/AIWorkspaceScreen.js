import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  ScrollView,
  KeyboardAvoidingView,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Platform,
  ActivityIndicator
} from 'react-native';

import { useCabinStore } from '../store/useCabinStore';

const TOOLS = [
  { id: 'reader', label: 'Reader' },
  { id: 'chat', label: 'AI Chat' },
  { id: 'youtube', label: 'YouTube' },
  { id: 'summary', label: 'Summary' },
  { id: 'quiz', label: 'Quiz' },
  { id: 'flashcards', label: 'Cards' },
];

export default function AIWorkspaceScreen() {
  const library = useCabinStore((state) => state.library || []);
  const [selectedBook, setSelectedBook] = useState(library[0] || null);
  const [layoutMode, setLayoutMode] = useState('duo'); 
  const [topTool, setTopTool] = useState('reader');
  const [bottomTool, setBottomTool] = useState('chat');

  // Chat State
  const [chatLog, setChatLog] = useState([]);
  const [chatInput, setChatInput] = useState('');
  const [isAiThinking, setIsAiThinking] = useState(false);

  // YouTube State
  const [ytQuery, setYtQuery] = useState('');

  const handleChatSend = useCallback(() => {
    if (!chatInput.trim()) return;
    
    const newMsg = { sender: 'user', text: chatInput };
    setChatLog((prev) => [...prev, newMsg]);
    setChatInput('');
    setIsAiThinking(true);

    setTimeout(() => {
      setChatLog((prev) => [
        ...prev, 
        { sender: 'ai', text: 'Backend stream connected. Awaiting vector context...' }
      ]);
      setIsAiThinking(false);
    }, 800);
  }, [chatInput]);

  const renderReader = () => (
    <View style={styles.panel}>
      <View style={styles.panelHeader}>
        <Text style={styles.panelTitle}>Document Reader</Text>
      </View>
      <ScrollView style={styles.panelContent}>
        <Text style={styles.neonText}>
          {selectedBook ? `Mounted: ${selectedBook.name}` : 'No document selected.'}
        </Text>
        <Text style={styles.mutedText}>
          PDF Engine standby. Reading progress tracked.
        </Text>
      </ScrollView>
    </View>
  );

  const renderChat = () => (
    <View style={styles.panel}>
      <ScrollView style={styles.chatScroll}>
        {chatLog.length === 0 ? (
          <Text style={styles.mutedText}>System initialized and ready.</Text>
        ) : (
          chatLog.map((msg, i) => (
            <View key={i} style={[
              styles.msgBubble, 
              msg.sender === 'user' ? styles.msgUser : styles.msgAi
            ]}>
              <Text style={styles.msgText}>{msg.text}</Text>
            </View>
          ))
        )}
        {isAiThinking && <ActivityIndicator color="#0ea5e9" style={{ alignSelf: 'flex-start', margin: 10 }} />}
      </ScrollView>

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.textInput}
          placeholder="Enter command..."
          placeholderTextColor="#0ea5e980"
          value={chatInput}
          onChangeText={setChatInput}
          onSubmitEditing={handleChatSend}
        />
        <TouchableOpacity style={styles.sendButton} onPress={handleChatSend}>
          <Text style={styles.sendBtnText}>Send</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  const renderYouTube = () => (
    <View style={styles.panel}>
      <View style={styles.panelHeader}>
        <Text style={styles.panelTitle}>Knowledge Injector</Text>
      </View>
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.textInput}
          placeholder="Search lectures..."
          placeholderTextColor="#0ea5e980"
          value={ytQuery}
          onChangeText={setYtQuery}
        />
        <TouchableOpacity style={styles.sendButton}>
          <Text style={styles.sendBtnText}>Search</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  const renderTool = (toolId) => {
    switch (toolId) {
      case 'reader': return renderReader();
      case 'chat': return renderChat();
      case 'youtube': return renderYouTube();
      default: return renderReader();
    }
  };

  return (
    <View style={styles.container}>
      {/* Top Toolbar */}
      <View style={styles.toolbar}>
        <Text style={styles.headerTitle}>AI Workspace</Text>
        <View style={styles.layoutControls}>
          <TouchableOpacity 
            onPress={() => setLayoutMode('single')} 
            style={[styles.iconButton, layoutMode === 'single' && styles.iconButtonActive]}
          >
            <Text style={[styles.modeBtnText, layoutMode === 'single' && styles.modeBtnTextActive]}>SINGLE</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            onPress={() => setLayoutMode('duo')} 
            style={[styles.iconButton, layoutMode === 'duo' && styles.iconButtonActive]}
          >
            <Text style={[styles.modeBtnText, layoutMode === 'duo' && styles.modeBtnTextActive]}>DUO</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Top Tool Tabs */}
      <View style={styles.tabBar}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.tabScroll}>
          {TOOLS.map(tool => {
            const isActive = topTool === tool.id;
            return (
              <TouchableOpacity 
                key={`top-${tool.id}`}
                onPress={() => setTopTool(tool.id)}
                style={[styles.tab, isActive && styles.tabActive]}
              >
                <Text style={[styles.tabText, isActive && styles.tabTextActive]}>{tool.label}</Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      {/* Workspace Stage */}
      <KeyboardAvoidingView 
        behavior={Platform.OS === "ios" ? "padding" : "height"} 
        style={styles.workspace}
      >
        <View style={styles.pane}>
          {renderTool(topTool)}
        </View>

        {layoutMode === 'duo' && (
          <>
            <View style={styles.divider}>
              <View style={styles.dividerHandle} />
            </View>
            
            <View style={styles.tabBar}>
              <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.tabScroll}>
                {TOOLS.map(tool => {
                  const isActive = bottomTool === tool.id;
                  return (
                    <TouchableOpacity 
                      key={`bottom-${tool.id}`}
                      onPress={() => setBottomTool(tool.id)}
                      style={[styles.tab, isActive && styles.tabActive]}
                    >
                      <Text style={[styles.tabText, isActive && styles.tabTextActive]}>{tool.label}</Text>
                    </TouchableOpacity>
                  );
                })}
              </ScrollView>
            </View>

            <View style={styles.pane}>
              {renderTool(bottomTool)}
            </View>
          </>
        )}
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#050505',
    paddingTop: Platform.OS === 'android' ? 30 : 0,
  },
  toolbar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#0ea5e940',
    backgroundColor: '#09090b',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#0ea5e9',
  },
  layoutControls: {
    flexDirection: 'row',
    gap: 8,
  },
  iconButton: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 6,
    backgroundColor: '#18181b',
    borderWidth: 1,
    borderColor: '#27272a',
  },
  iconButtonActive: {
    borderColor: '#0ea5e9',
    backgroundColor: '#0ea5e920',
  },
  modeBtnText: {
    color: '#71717a',
    fontSize: 10,
    fontWeight: 'bold',
  },
  modeBtnTextActive: {
    color: '#0ea5e9',
  },
  tabBar: {
    backgroundColor: '#09090b',
    borderBottomWidth: 1,
    borderBottomColor: '#0ea5e920',
  },
  tabScroll: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    flexDirection: 'row',
  },
  tab: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    marginRight: 8,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'transparent',
  },
  tabActive: {
    borderColor: '#0ea5e9',
    backgroundColor: '#0ea5e915',
  },
  tabText: {
    color: '#71717a',
    fontSize: 12,
    fontWeight: '600',
  },
  tabTextActive: {
    color: '#0ea5e9',
  },
  workspace: {
    flex: 1,
  },
  pane: {
    flex: 1,
    backgroundColor: '#050505',
  },
  divider: {
    height: 16,
    backgroundColor: '#09090b',
    justifyContent: 'center',
    alignItems: 'center',
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: '#0ea5e920',
  },
  dividerHandle: {
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#0ea5e940',
  },
  panel: {
    flex: 1,
    padding: 16,
  },
  panelHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  panelTitle: {
    color: '#e0f2fe',
    fontSize: 16,
    fontWeight: 'bold',
  },
  panelContent: {
    flex: 1,
  },
  neonText: {
    color: '#0ea5e9',
    fontSize: 14,
    marginBottom: 8,
  },
  mutedText: {
    color: '#71717a',
    fontSize: 14,
  },
  chatScroll: {
    flex: 1,
    marginBottom: 16,
  },
  msgBubble: {
    padding: 12,
    borderRadius: 12,
    marginBottom: 8,
    maxWidth: '85%',
    borderWidth: 1,
  },
  msgUser: {
    alignSelf: 'flex-end',
    backgroundColor: '#0ea5e920',
    borderColor: '#0ea5e950',
  },
  msgAi: {
    alignSelf: 'flex-start',
    backgroundColor: '#18181b',
    borderColor: '#27272a',
  },
  msgText: {
    color: '#e0f2fe',
    fontSize: 14,
    lineHeight: 20,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#09090b',
    borderWidth: 1,
    borderColor: '#0ea5e950',
    borderRadius: 12,
    padding: 6,
  },
  textInput: {
    flex: 1,
    color: '#e0f2fe',
    paddingHorizontal: 12,
    paddingVertical: 8,
    fontSize: 14,
  },
  sendButton: {
    backgroundColor: '#0ea5e9',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sendBtnText: {
    color: '#09090b',
    fontWeight: 'bold',
    fontSize: 12,
  },
});
