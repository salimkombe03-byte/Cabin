// src/screens/YouTubeImportScreen.js
import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  ActivityIndicator,
  Image,
  Alert,
} from "react-native";

import GlassCard from "../components/GlassCard";
import GradientButton from "../components/GradientButton";

export default function YouTubeImportScreen({ navigation }) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [synthesizingId, setSynthesizingId] = useState(null);

  // Searches an open, CORS-friendly Invidious YouTube instance
  const handleSearch = async () => {
    if (!query.trim()) return;
    setIsSearching(true);
    setResults([]);

    try {
      // Free public YouTube API mirror
      const res = await fetch(
        `https://inv.tux.ovh/api/v1/search?q=${encodeURIComponent(query)}&type=video`
      );
      const data = await res.json();
      setResults(data.slice(0, 8)); // Grab top 8 hits
    } catch (err) {
      Alert.alert("Network Error", "Could not reach the video index.");
    } finally {
      setIsSearching(false);
    }
  };

  const handleSynthesize = async (video) => {
    setSynthesizingId(video.videoId);

    try {
      /* 
         THIS IS WHERE YOU CALL YOUR TINY SERVERLESS BACKEND:
         const response = await fetch(`https://your-server.com/transcript?id=${video.videoId}`);
         const { text } = await response.json();
      */

      // Mocking the 2-second extraction delay for the UI:
      setTimeout(() => {
        setSynthesizingId(null);
        Alert.alert(
          "Knowledge Extracted 🧠",
          `Successfully indexed "${video.title.slice(0, 30)}...". Sent to AI Workspace!`
        );
        // navigation.navigate("AIWorkspace", { importedText: text });
      }, 2000);

    } catch (e) {
      setSynthesizingId(null);
      Alert.alert("Error", "Failed to parse video audio.");
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Top Bar */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Text style={styles.backArrow}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>YouTube Parser</Text>
        <View style={{ width: 40 }} />
      </View>

      <View style={styles.body}>
        {/* Search Input Box */}
        <View style={styles.searchRow}>
          <TextInput
            style={styles.input}
            placeholder="Topic (e.g. 'Quantum Computing crash course')"
            placeholderTextColor="#64748b"
            value={query}
            onChangeText={setQuery}
            onSubmitEditing={handleSearch}
          />
          <TouchableOpacity onPress={handleSearch} style={styles.searchAction}>
            <Text style={{ fontSize: 18 }}>📺</Text>
          </TouchableOpacity>
        </View>

        {isSearching && (
          <View style={styles.centerBox}>
            <ActivityIndicator size="large" color="#ef4444" />
            <Text style={styles.loadingSub}>Scouring YouTube channels...</Text>
          </View>
        )}

        {/* Results List */}
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.list}>
          {results.map((item) => {
            const isWorking = synthesizingId === item.videoId;

            return (
              <GlassCard key={item.videoId} style={styles.videoCard}>
                <Image
                  source={{ uri: `https://i.ytimg.com/vi/${item.videoId}/hqdefault.jpg` }}
                  style={styles.thumb}
                  resizeMode="cover"
                />
                
                <View style={styles.meta}>
                  <Text style={styles.videoTitle} numberOfLines={2}>
                    {item.title}
                  </Text>
                  <Text style={styles.channelName}>{item.author}</Text>
                </View>

                <TouchableOpacity
                  disabled={isWorking}
                  onPress={() => handleSynthesize(item)}
                  style={[styles.importBtn, isWorking && { opacity: 0.5 }]}
                >
                  {isWorking ? (
                    <ActivityIndicator size="small" color="white" />
                  ) : (
                    <Text style={styles.importText}>＋ Extract to Cabin</Text>
                  )}
                </TouchableOpacity>
              </GlassCard>
            );
          })}
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#020617" },
  header: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingHorizontal: 20, marginTop: 10 },
  backBtn: { width: 40, height: 40, borderRadius: 20, backgroundColor: "#1e293b", alignItems: "center", justifyContent: "center", borderWidth: 1, borderColor: "#334155" },
  backArrow: { color: "#94a3b8", fontSize: 20, fontWeight: "bold" },
  headerTitle: { color: "white", fontSize: 18, fontWeight: "700" },

  body: { flex: 1, padding: 20 },
  searchRow: { flexDirection: "row", gap: 10, marginBottom: 20 },
  input: { flex: 1, height: 52, backgroundColor: "#0f172a", borderRadius: 16, paddingHorizontal: 18, color: "white", borderWidth: 1, borderColor: "#1e293b" },
  searchAction: { width: 52, height: 52, backgroundColor: "#ef444420", borderWidth: 1.5, borderColor: "#ef4444", borderRadius: 16, alignItems: "center", justifyContent: "center" },

  centerBox: { marginTop: 60, alignItems: "center", gap: 12 },
  loadingSub: { color: "#64748b", fontSize: 13 },

  list: { gap: 16, paddingBottom: 40 },
  videoCard: { padding: 12, gap: 12 },
  thumb: { width: "100%", height: 160, borderRadius: 12, backgroundColor: "#1e293b" },
  meta: { paddingHorizontal: 4 },
  videoTitle: { color: "white", fontSize: 16, fontWeight: "700", lineHeight: 22 },
  channelName: { color: "#ef4444", fontSize: 12, fontWeight: "600", marginTop: 4 },

  importBtn: { height: 44, backgroundColor: "#ef4444", borderRadius: 12, alignItems: "center", justifyContent: "center" },
  importText: { color: "white", fontWeight: "700", fontSize: 14 },
});
