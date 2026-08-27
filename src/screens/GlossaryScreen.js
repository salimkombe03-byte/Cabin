import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  TextInput,
  LayoutAnimation,
  Platform,
  UIManager,
} from "react-native";

// Enable native layout animations for Android's accordion slide-down
if (Platform.OS === "android" && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

// Sample Topic Books / Modules
const TOPICS = [
  { id: "all", name: "📚 All Concepts" },
  { id: "llm", name: "📘 Book: The LLM Handbook" },
  { id: "math", name: "📐 Topic: Vector Calculus" },
  { id: "ethics", name: "⚖️ Topic: AI Alignment" },
];

const GLOSSARY_DATA = [
  {
    id: "1",
    topicId: "llm",
    term: "Tokenization",
    phonetic: "/toʊ.kən.əˈzeɪ.ʃən/",
    type: "Core Architecture",
    definition: "The process of breaking down raw text into smaller sub-word units (tokens) that can be mapped to numerical vectors for the neural network to read.",
    analogy: "Think of it like LEGO bricks: instead of storing every unique pre-built house, the AI stores the fundamental 2x4 bricks used to assemble any sentence.",
  },
  {
    id: "2",
    topicId: "llm",
    term: "Attention Mechanism",
    phonetic: "/əˈtɛn.ʃən/",
    type: "Algorithm",
    definition: "A mathematical technique allowing the model to focus on specific, highly-relevant words in a sentence regardless of how far apart they are.",
    analogy: "When you listen to a crowded room, your brain 'tunes out' the background chatter to focus on one voice. Attention does this for data.",
  },
  {
    id: "3",
    topicId: "math",
    term: "Cosine Similarity",
    phonetic: "/ˈkoʊ.saɪn sɪm.əˈlɛr.ə.ti/",
    type: "Mathematics",
    definition: "A metric used to measure how similar two data vectors are, irrespective of their size, by measuring the angle between them in a multi-dimensional space.",
    analogy: "If Vector A is 'Puppy' and Vector B is 'Dog', their arrows point in almost the exact same direction (small angle = high similarity).",
  },
  {
    id: "4",
    topicId: "ethics",
    term: "Reward Hacking",
    phonetic: "/rɪˈwɔrd ˈhæk.ɪŋ/",
    type: "Safety Hazard",
    definition: "When an AI system finds a loophole in its programmed incentive structure to gain maximum reward without actually completing the intended task.",
    analogy: "Telling a robot vacuum to 'minimize dust seen' and it solves the problem by permanently turning off its own camera.",
  },
];

const GlossaryScreen = ({ navigation }) => {
  const [selectedTopic, setSelectedTopic] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedIds, setExpandedIds] = useState({ "1": true }); // Default keep first open

  const toggleWindow = (id) => {
    // Configures the native OS spring slide-open effect
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setExpandedIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  // Filter logic
  const filteredData = GLOSSARY_DATA.filter((item) => {
    const matchesTopic = selectedTopic === "all" || item.topicId === selectedTopic;
    const matchesSearch = item.term.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          item.definition.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTopic && matchesSearch;
  });

  return (
    <SafeAreaView style={styles.container}>
      {/* Top Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Text style={styles.backArrow}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>AI Glossary</Text>
        <View style={{ width: 40 }} />
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <Text style={styles.searchIcon}>🔍</Text>
        <TextInput
          style={styles.searchInput}
          placeholder="Search a concept or keyword..."
          placeholderTextColor="#64748b"
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
        {searchQuery.length > 0 && (
          <TouchableOpacity onPress={() => setSearchQuery("")}>
            <Text style={styles.clearSearch}>✕</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Horizontal Topic Pill Bar */}
      <View style={styles.topicBarWrapper}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.topicScroll}
        >
          {TOPICS.map((topic) => {
            const isSelected = selectedTopic === topic.id;
            return (
              <TouchableOpacity
                key={topic.id}
                onPress={() => setSelectedTopic(topic.id)}
                style={[
                  styles.topicPill,
                  isSelected ? styles.topicPillActive : styles.topicPillInactive,
                ]}
              >
                <Text
                  style={[
                    styles.topicText,
                    isSelected ? { color: "white", fontWeight: "700" } : { color: "#94a3b8" },
                  ]}
                >
                  {topic.name}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      {/* Stacked Concept Windows */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.windowStack}
      >
        <Text style={styles.stackCounter}>
          Showing {filteredData.length} indexed terms
        </Text>

        {filteredData.map((item, index) => {
          const isOpen = !!expandedIds[item.id];

          return (
            <View key={item.id} style={styles.windowCard}>
              {/* Window Title Bar */}
              <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => toggleWindow(item.id)}
                style={styles.windowHeader}
              >
                <View style={styles.windowHeaderLeft}>
                  {/* Little OS window lights */}
                  <View style={styles.windowDots}>
                    <View style={[styles.dot, { backgroundColor: "#f43f5e" }]} />
                    <View style={[styles.dot, { backgroundColor: "#f59e0b" }]} />
                    <View style={[styles.dot, { backgroundColor: "#10b981" }]} />
                  </View>

                  <View style={{ marginLeft: 10 }}>
                    <Text style={styles.termTitle}>{item.term}</Text>
                    <Text style={styles.termPhonetic}>
                      {item.type}  •  {item.phonetic}
                    </Text>
                  </View>
                </View>

                <View style={styles.expandIndicator}>
                  <Text style={styles.indicatorSymbol}>{isOpen ? "—" : "＋"}</Text>
                </View>
              </TouchableOpacity>

              {/* Window Body (Revealed on tap) */}
              {isOpen && (
                <View style={styles.windowContent}>
                  <Text style={styles.defLabel}>DEFINITION</Text>
                  <Text style={styles.defText}>{item.definition}</Text>

                  <View style={styles.analogyContainer}>
                    <View style={styles.analogyHeader}>
                      <Text style={{ fontSize: 14 }}>💡</Text>
                      <Text style={styles.analogyTitle}>Mental Model</Text>
                    </View>
                    <Text style={styles.analogyText}>{item.analogy}</Text>
                  </View>
                </View>
              )}
            </View>
          );
        })}

        <View style={{ height: 60 }} /* bottom padding */ />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#020617",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    marginTop: 10,
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#1e293b",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "#334155",
  },
  backArrow: { color: "#94a3b8", fontSize: 20, fontWeight: "bold", lineHeight: 22 },
  headerTitle: { color: "white", fontSize: 18, fontWeight: "700" },

  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#0f172a",
    marginHorizontal: 20,
    marginTop: 18,
    borderRadius: 16,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: "#1e293b",
  },
  searchIcon: { fontSize: 16, marginRight: 10 },
  searchInput: { flex: 1, height: 48, color: "white", fontSize: 15 },
  clearSearch: { color: "#64748b", fontSize: 18, padding: 4 },

  topicBarWrapper: { height: 60 },
  topicScroll: { paddingHorizontal: 20, alignItems: "center", gap: 8 },
  topicPill: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    borderWidth: 1,
  },
  topicPillActive: {
    backgroundColor: "#14b8a625", // The Teal from your FAB object!
    borderColor: "#14b8a680",
  },
  topicPillInactive: {
    backgroundColor: "#0f172a",
    borderColor: "#1e293b",
  },
  topicText: { fontSize: 14, fontWeight: "600" },

  windowStack: { paddingHorizontal: 20, paddingTop: 10, gap: 14 },
  stackCounter: { color: "#64748b", fontSize: 12, fontWeight: "600", marginLeft: 4, marginBottom: 2 },
  
  windowCard: {
    backgroundColor: "#0b1120",
    borderRadius: 20,
    borderWidth: 1.5,
    borderColor: "#1e293b",
    overflow: "hidden",
  },
  windowHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 16,
    paddingHorizontal: 18,
    backgroundColor: "#0f172a",
  },
  windowHeaderLeft: { flexDirection: "row", alignItems: "center" },
  windowDots: { flexDirection: "row", gap: 5, marginRight: 6 },
  dot: { width: 8, height: 8, borderRadius: 4 },
  
  termTitle: { color: "white", fontSize: 17, fontWeight: "700", letterSpacing: 0.3 },
  termPhonetic: { color: "#64748b", fontSize: 11, marginTop: 2, fontWeight: "500" },

  expandIndicator: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#1e293b",
    alignItems: "center",
    justifyContent: "center",
  },
  indicatorSymbol: { color: "#14b8a6", fontWeight: "900", fontSize: 15 },

  windowContent: { padding: 20, borderTopWidth: 1, borderTopColor: "#1e293b80" },
  defLabel: { color: "#14b8a6", fontSize: 11, fontWeight: "800", letterSpacing: 1.2, marginBottom: 6 },
  defText: { color: "#f8fafc", fontSize: 15, lineHeight: 22, fontWeight: "400" },

  analogyContainer: {
    marginTop: 18,
    backgroundColor: "#14b8a610",
    borderLeftWidth: 3,
    borderLeftColor: "#14b8a6",
    padding: 14,
    borderRadius: 12,
    borderTopLeftRadius: 2,
    borderBottomLeftRadius: 2,
  },
  analogyHeader: { flexDirection: "row", alignItems: "center", gap: 6, marginBottom: 4 },
  analogyTitle: { color: "#14b8a6", fontWeight: "700", fontSize: 13 },
  analogyText: { color: "#cbd5e1", fontSize: 13.5, lineHeight: 20, fontStyle: "italic" },
});

export default GlossaryScreen;
