import React, { useState } from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  FlatList, 
  SafeAreaView, 
  TouchableOpacity 
} from 'react-native';
import { useCabinStore } from '../store/useCabinStore';
import { useOffline } from '../context/OfflineContext';

export default function ChatScreen() {
  const { isConnected } = useOffline();
  const { decks, library } = useCabinStore();

  // Functional state: dynamic logs generated from local offline storage
  const [logs, setLogs] = useState([
    { 
      id: '1', 
      sender: 'Cabin System', 
      text: isConnected ? 'Online status: Connected to edge proxy.' : 'Offline status: Operating on local SQLite/AsyncStorage cache.' 
    },
    { 
      id: '2', 
      sender: 'AI Engine', 
      text: `Loaded ${library.length} books and ${decks.length} flashcard decks from local storage.` 
    },
  ]);

  // Functional action: Generate a study diagnostic log on click
  const handleRunDiagnostic = () => {
    const newLog = {
      id: Date.now().toString(),
      sender: 'Diagnostic Tool',
      text: `Sync Check: Decks active [${decks.length}], Library volume [${library.length} items]. Zero network overhead.`
    };
    setLogs((prevLogs) => [newLog, ...prevLogs]);
  };

  const renderItem = ({ item }) => (
    <View style={[
      styles.messageBubble, 
      item.sender === 'Cabin System' ? styles.systemBubble : styles.aiBubble
    ]}>
      <Text style={styles.senderText}>{item.sender}</Text>
      <Text style={styles.messageText}>{item.text}</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Study Log Feed</Text>
        <View style={styles.statusBadge}>
          <View style={[styles.dot, { backgroundColor: isConnected ? '#10b981' : '#f59e0b' }]} />
          <Text style={styles.statusText}>{isConnected ? 'Online' : 'Offline'}</Text>
        </View>
      </View>

      <FlatList
        data={logs}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        inverted // Keeps the latest log visible at the top/bottom context flow
      />

      {/* Functional Trigger Panel (No User Text Input) */}
      <View style={styles.actionFooter}>
        <TouchableOpacity style={styles.actionButton} onPress={handleRunDiagnostic}>
          <Text style={styles.actionButtonText}>⚡ Run Local Storage Diagnostic</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#09090b',
  },
  header: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#27272a',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerTitle: {
    color: '#f4f4f5',
    fontSize: 18,
    fontWeight: 'bold',
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#18181b',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#27272a',
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginRight: 6,
  },
  statusText: {
    color: '#a1a1aa',
    fontSize: 12,
    fontWeight: '500',
  },
  listContainer: {
    padding: 16,
    gap: 12,
  },
  messageBubble: {
    padding: 14,
    borderRadius: 12,
    maxWidth: '85%',
  },
  systemBubble: {
    backgroundColor: '#18181b',
    borderWidth: 1,
    borderColor: '#27272a',
    alignSelf: 'stretch',
  },
  aiBubble: {
    backgroundColor: '#27272a',
    alignSelf: 'flex-start',
  },
  senderText: {
    color: '#38bdf8',
    fontSize: 11,
    marginBottom: 4,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
  messageText: {
    color: '#f4f4f5',
    fontSize: 15,
    lineHeight: 20,
  },
  actionFooter: {
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: '#27272a',
    backgroundColor: '#09090b',
  },
  actionButton: {
    backgroundColor: '#0e7490',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  actionButtonText: {
    color: '#ffffff',
    fontWeight: 'bold',
    fontSize: 14,
  },
});
