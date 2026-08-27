// src/screens/LibraryScreen.js

import React, { useState } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Animated,
  TextInput,
  Modal,
  Pressable,
} from "react-native";

import { useCabinStore } from "../store/useCabinStore";
import GlassCard from "../components/GlassCard";

const ProgressBar = ({ progress = 0 }) => {
  const widthAnim = React.useRef(new Animated.Value(0)).current;

  React.useEffect(() => {
    Animated.timing(widthAnim, {
      toValue: progress,
      duration: 400,
      useNativeDriver: false,
    }).start();
  }, [progress]);

  const widthInterpolate = widthAnim.interpolate({
    inputRange: [0, 100],
    outputRange: ["0%", "100%"],
  });

  return (
    <View
      style={{
        height: 6,
        backgroundColor: "#334155",
        borderRadius: 6,
        overflow: "hidden",
        marginTop: 6,
      }}
    >
      <Animated.View
        style={{
          height: "100%",
          width: widthInterpolate,
          backgroundColor: "#38bdf8",
        }}
      />
    </View>
  );
};

const formatStudyTime = (minutes = 0) => {
  if (!minutes) return "No study time yet";

  const weeks = Math.floor(minutes / (60 * 24 * 7));
  const days = Math.floor((minutes % (60 * 24 * 7)) / (60 * 24));
  const hours = Math.floor((minutes % (60 * 24)) / 60);
  const mins = Math.floor(minutes % 60);

  let result = "";
  if (weeks > 0) result += `\( {weeks} week \){weeks > 1 ? "s" : ""} `;
  if (days > 0) result += `\( {days} day \){days > 1 ? "s" : ""} `;
  if (hours > 0) result += `\( {hours} hour \){hours > 1 ? "s" : ""} `;
  if (mins > 0 && weeks === 0 && days === 0) result += `\( {mins} minute \){mins > 1 ? "s" : ""}`;

  return result.trim() || "Just started";
};

export default function LibraryScreen({ navigation }) {
  const library = useCabinStore((state) => state.library);
  const removeBook = useCabinStore((state) => state.removeBook);

  const [search, setSearch] = useState("");
  const [selectedBook, setSelectedBook] = useState(null);
  const [showOptions, setShowOptions] = useState(false);
  const [showStreak, setShowStreak] = useState(false);

  const filteredLibrary = library.filter((book) =>
    book.name.toLowerCase().includes(search.toLowerCase())
  );

  const openOptions = (book) => {
    setSelectedBook(book);
    setShowOptions(true);
  };

  const closeOptions = () => {
    setShowOptions(false);
    setSelectedBook(null);
  };

  const handleViewStreak = () => {
    setShowOptions(false);
    setShowStreak(true);
  };

  const handleDelete = () => {
    if (selectedBook) {
      setShowOptions(false);
      Alert.alert(
        "Remove Book",
        `Remove "${selectedBook.name}" from library?`,
        [
          { text: "Cancel", style: "cancel" },
          {
            text: "Remove",
            style: "destructive",
            onPress: () => removeBook(selectedBook.id),
          },
        ]
      );
    }
  };

  const renderBook = ({ item }) => (
    <TouchableOpacity
      onPress={() => navigation.navigate("Reader", { book: item })}
      style={{
        backgroundColor: "#1e2937",
        padding: 16,
        borderRadius: 12,
        marginBottom: 12,
        flexDirection: "row",
        alignItems: "center",
      }}
    >
      <Text style={{ color: "#64748b", fontSize: 24 }}>
        📕
      </Text>

      <View style={{ flex: 1, marginLeft: 12 }}>
        <Text
          numberOfLines={1}
          style={{
            color: "white",
            fontSize: 16,
            fontWeight: "600",
          }}
        >
          {item.name}
        </Text>
        <ProgressBar progress={item.progress || 0} />
      </View>

      {/* Cabin-style three-dot menu */}
      <TouchableOpacity
        onPress={() => openOptions(item)}
        style={{ padding: 8 }}
      >
        <Text
          style={{
            color: "#94a3b8",
            fontSize: 28,
            fontWeight: "bold",
            lineHeight: 28,
          }}
        >
          ⋮
        </Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: "#020617",
        padding: 20,
      }}
    >
      <Text
        style={{
          color: "white",
          fontSize: 32,
          fontWeight: "800",
          marginBottom: 20,
        }}
      >
        Your Library
      </Text>

      <TextInput
        placeholder="Search books..."
        placeholderTextColor="#64748b"
        value={search}
        onChangeText={setSearch}
        style={{
          backgroundColor: "#111827",
          color: "white",
          padding: 14,
          borderRadius: 12,
          marginBottom: 20,
        }}
      />

      {filteredLibrary.length === 0 ? (
        <GlassCard>
          <Text
            style={{
              color: "#94a3b8",
              textAlign: "center",
              fontSize: 16,
            }}
          >
            {search.trim()
              ? "No matching books found."
              : "No books yet. Import a PDF from the Home screen."}
          </Text>
        </GlassCard>
      ) : (
        <FlatList
          data={filteredLibrary}
          keyExtractor={(item) => item.id}
          renderItem={renderBook}
          showsVerticalScrollIndicator={false}
        />
      )}

      {/* Custom Cabin-style Options Modal */}
      <Modal
        visible={showOptions}
        transparent
        animationType="fade"
        onRequestClose={closeOptions}
      >
        <Pressable
          style={{
            flex: 1,
            backgroundColor: "rgba(0,0,0,0.7)",
            justifyContent: "center",
            alignItems: "center",
          }}
          onPress={closeOptions}
        >
          <GlassCard style={{ width: "85%", maxWidth: 320 }}>
            <Text
              style={{
                color: "white",
                fontSize: 18,
                fontWeight: "600",
                textAlign: "center",
                marginBottom: 20,
              }}
            >
              {selectedBook?.name}
            </Text>

            <TouchableOpacity
              onPress={handleViewStreak}
              style={{
                backgroundColor: "#1e2937",
                padding: 16,
                borderRadius: 12,
                marginBottom: 12,
                alignItems: "center",
              }}
            >
              <Text style={{ color: "#38bdf8", fontSize: 16, fontWeight: "600" }}>
                📈 View Study Streak
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={handleDelete}
              style={{
                backgroundColor: "#1e2937",
                padding: 16,
                borderRadius: 12,
                alignItems: "center",
              }}
            >
              <Text style={{ color: "#ef4444", fontSize: 16, fontWeight: "600" }}>
                🗑️ Delete Book
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={closeOptions}
              style={{ marginTop: 16 }}
            >
              <Text style={{ color: "#94a3b8", textAlign: "center" }}>Cancel</Text>
            </TouchableOpacity>
          </GlassCard>
        </Pressable>
      </Modal>

      {/* Study Streak Modal */}
      <Modal
        visible={showStreak}
        transparent
        animationType="fade"
        onRequestClose={() => setShowStreak(false)}
      >
        <Pressable
          style={{
            flex: 1,
            backgroundColor: "rgba(0,0,0,0.7)",
            justifyContent: "center",
            alignItems: "center",
          }}
          onPress={() => setShowStreak(false)}
        >
          <GlassCard style={{ width: "85%", padding: 24, alignItems: "center" }}>
            <Text style={{ fontSize: 32, marginBottom: 8 }}>📈</Text>
            <Text
              style={{
                color: "white",
                fontSize: 20,
                fontWeight: "700",
                textAlign: "center",
                marginBottom: 12,
              }}
            >
              Study Time
            </Text>
            <Text
              style={{
                color: "#38bdf8",
                fontSize: 28,
                fontWeight: "600",
                textAlign: "center",
                marginBottom: 8,
              }}
            >
              {formatStudyTime(selectedBook?.totalStudyMinutes || 0)}
            </Text>
            <Text style={{ color: "#94a3b8", textAlign: "center" }}>
              for {selectedBook?.name}
            </Text>

            <TouchableOpacity
              onPress={() => setShowStreak(false)}
              style={{
                marginTop: 24,
                backgroundColor: "#1e2937",
                paddingVertical: 12,
                paddingHorizontal: 32,
                borderRadius: 999,
              }}
            >
              <Text style={{ color: "white", fontWeight: "600" }}>Close</Text>
            </TouchableOpacity>
          </GlassCard>
        </Pressable>
      </Modal>
    </View>
  );
}
