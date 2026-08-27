import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  SafeAreaView,
} from "react-native";

import GradientButton from "../components/GradientButton";

export default function ReaderScreen({ route, navigation }) {
  const { book, updateBook } = route.params;
  const [progress, setProgress] = useState(book.progress || 0);
  const [content, setContent] = useState("Loading book content..."); // Replace with real content later

  // Simulate loading content from uri
  useEffect(() => {
    // TODO: Fetch/parse book content from book.uri
    // For now, placeholder
    setContent(
      "Once upon a time in a cabin deep in the woods...\n\n" +
      "This is where the actual book text would go. You can load from book.uri here."
    );
  }, [book.uri]);

  const handleProgressUpdate = (newProgress) => {
    setProgress(newProgress);
    updateBook(book.id, { progress: newProgress });
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.backButton} onPress={() => navigation.goBack()}>
          ←
        </Text>
        <Text style={styles.title}>{book.name}</Text>
      </View>

      <View style={styles.progressBarContainer}>
        <View style={[styles.progressBar, { width: `${progress}%` }]} />
        <Text style={styles.progressText}>{progress}% read</Text>
      </View>

      <ScrollView style={styles.contentContainer}>
        <Text style={styles.content}>{content}</Text>
      </ScrollView>

      <View style={styles.controls}>
        <GradientButton
          title="Mark 25% Read"
          onPress={() => handleProgressUpdate(25)}
        />
        <GradientButton
          title="Mark 50% Read"
          onPress={() => handleProgressUpdate(50)}
          style={{ marginTop: 12 }}
        />
        <GradientButton
          title="Mark Finished"
          onPress={() => handleProgressUpdate(100)}
          style={{ marginTop: 12 }}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#020617",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#1e2937",
  },
  backButton: {
    fontSize: 28,
    color: "#94a3b8",
    marginRight: 16,
    padding: 8,
  },
  title: {
    color: "white",
    fontSize: 20,
    fontWeight: "700",
    flex: 1,
  },
  progressBarContainer: {
    height: 6,
    backgroundColor: "#1e2937",
    marginHorizontal: 24,
    marginTop: 8,
    borderRadius: 3,
    overflow: "hidden",
    position: "relative",
  },
  progressBar: {
    height: "100%",
    backgroundColor: "#06b6d4",
  },
  progressText: {
    color: "#94a3b8",
    fontSize: 12,
    textAlign: "right",
    marginHorizontal: 24,
    marginTop: 4,
  },
  contentContainer: {
    flex: 1,
    padding: 24,
  },
  content: {
    color: "#e2e8f0",
    fontSize: 18,
    lineHeight: 28,
  },
  controls: {
    padding: 24,
    borderTopWidth: 1,
    borderTopColor: "#1e2937",
  },
});
