// src/components/HomeCard.js

import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { useCabinStore } from "../store/useCabinStore";

// --- Neumorphic Components ---
const BACKGROUND_COLOR = "#E0E5EC";
const TEXT_MAIN = "#334155";
const TEXT_MUTED = "#64748B";
const ACCENT = "#0284c7";

const NeuCard = ({ children, style }) => (
  <View style={[styles.neuShadowDark, style]}>
    <View style={styles.neuShadowLight}>
      <View style={[styles.neuContainer, { padding: 20 }]}>
        {children}
      </View>
    </View>
  </View>
);

const NeuButton = ({ title, onPress, style }) => (
  <TouchableOpacity 
    onPress={onPress} 
    activeOpacity={0.7}
    style={[styles.neuShadowDark, { borderRadius: 12 }, style]}
  >
    <View style={[styles.neuShadowLight, { borderRadius: 12 }]}>
      <View style={[styles.neuContainer, styles.neuButtonInner]}>
        <Text style={styles.neuButtonText}>{title}</Text>
      </View>
    </View>
  </TouchableOpacity>
);

const NeuToolButton = ({ title, onPress }) => (
  <TouchableOpacity 
    onPress={onPress} 
    activeOpacity={0.7}
    style={[styles.neuShadowDark, { borderRadius: 12, flex: 1, minWidth: "45%" }]}
  >
    <View style={[styles.neuShadowLight, { borderRadius: 12 }]}>
      <View style={[styles.neuContainer, styles.toolItemInner]}>
        <Text style={styles.toolText}>{title}</Text>
      </View>
    </View>
  </TouchableOpacity>
);

// --- Main Component ---

export default function HomeCard({ navigation }) {
  const library = useCabinStore((state) => state.library);

  const totalBooks = library.length;
  const totalNotes = library.reduce((sum, book) => sum + (book.notes?.length || 0), 0);

  return (
    <NeuCard>
      <Text style={styles.title}>Study Toolkit</Text>

      <View style={styles.statsContainer}>
        <View style={styles.stat}>
          <Text style={styles.statNumber}>{totalBooks}</Text>
          <Text style={styles.statLabel}>Books</Text>
        </View>
        <View style={styles.stat}>
          <Text style={styles.statNumber}>{totalNotes}</Text>
          <Text style={styles.statLabel}>Notes</Text>
        </View>
      </View>

      <View style={styles.toolsContainer}>
        <NeuToolButton 
          title="AI Chat" 
          onPress={() => navigation.navigate("Chat")} 
        />
        <NeuToolButton 
          title="Notes" 
          onPress={() => navigation.navigate("Notes")} 
        />
        <NeuToolButton 
          title="Bookmarks" 
          onPress={() => navigation.navigate("Bookmarks")} 
        />
        <NeuToolButton 
          title="Flashcards" 
          onPress={() => navigation.navigate("Flashcards")} 
        />
        <NeuToolButton 
          title="Quizzes" 
          onPress={() => navigation.navigate("Quizzes")} 
        />
      </View>

      <NeuButton
        title="Open Full AI Workspace"
        onPress={() => navigation.navigate("AIWorkspace")}
        style={{ marginTop: 16 }}
      />
    </NeuCard>
  );
}

// --- Styles ---

const styles = StyleSheet.create({
  title: {
    color: TEXT_MAIN,
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 16,
  },
  statsContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginBottom: 20,
    paddingVertical: 16,
    backgroundColor: BACKGROUND_COLOR,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#D1D9E6", // Soft border to create depth against the card
  },
  stat: {
    alignItems: "center",
  },
  statNumber: {
    color: ACCENT,
    fontSize: 28,
    fontWeight: "800",
  },
  statLabel: {
    color: TEXT_MUTED,
    fontSize: 14,
    fontWeight: "600",
    marginTop: 4,
  },
  toolsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
    marginBottom: 8,
  },
  toolItemInner: {
    paddingVertical: 14,
    paddingHorizontal: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  toolText: {
    color: TEXT_MAIN,
    fontWeight: "600",
    fontSize: 15,
  },
  
  // React Native Neumorphic Dual-Shadow Technique
  neuShadowDark: {
    shadowColor: "#A3B1C6",
    shadowOffset: { width: 6, height: 6 },
    shadowOpacity: 0.6,
    shadowRadius: 10,
    elevation: 8,
    borderRadius: 20,
    backgroundColor: BACKGROUND_COLOR,
  },
  neuShadowLight: {
    shadowColor: "#FFFFFF",
    shadowOffset: { width: -6, height: -6 },
    shadowOpacity: 0.8,
    shadowRadius: 10,
    borderRadius: 20,
    backgroundColor: BACKGROUND_COLOR,
  },
  neuContainer: {
    borderRadius: 20,
    backgroundColor: BACKGROUND_COLOR,
    overflow: "hidden",
  },
  neuButtonInner: {
    paddingVertical: 14,
    paddingHorizontal: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  neuButtonText: {
    color: TEXT_MAIN,
    fontSize: 16,
    fontWeight: "600",
  },
});
