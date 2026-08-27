import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
  StyleSheet,
  SafeAreaView,
} from "react-native";

import GlassCard from "../components/GlassCard";
import GradientButton from "../components/GradientButton";
import { useCabinStore } from "../store/useCabinStore";

export default function QuizScreen({ navigation }) {
  const [selectedBook, setSelectedBook] = useState(null);
  const [currentQuiz, setCurrentQuiz] = useState(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [showResults, setShowResults] = useState(false);

  const library = useCabinStore((state) => state.library);

  // Placeholder - replace with real AI API call later
  const generateQuiz = async (book) => {
    setIsLoading(true);
    try {
      const quiz = [
        {
          question: `What is the core underlying thesis of "${book.name}"?`,
          options: [
            "Scaling laws plateau after 10 Trillion parameters",
            "Attention mechanisms are a generalized form of routing",
            "Synthetic data generation introduces recursive model collapse",
            "Compute is the only fundamentally defensible moat"
          ],
          answer: "Attention mechanisms are a generalized form of routing",
        },
        {
          question: `In the context of ${book.name}, how is 'drift' mitigated?`,
          options: [
            "Continuous LoRA weight merging",
            "Strict RLHF policy clipping",
            "Vector database re-indexing",
            "Freezing the lower attention layers"
          ],
          answer: "Continuous LoRA weight merging",
        },
      ];

      setCurrentQuiz(quiz);
      setCurrentQuestionIndex(0);
      setScore(0);
      setShowResults(false);
    } catch (error) {
      Alert.alert("Error", "Failed to generate AI quiz.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleAnswer = (selectedOption) => {
    const currentQuestion = currentQuiz[currentQuestionIndex];
    if (selectedOption === currentQuestion.answer) {
      setScore(score + 1);
    }

    if (currentQuestionIndex + 1 < currentQuiz.length) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      setShowResults(true);
    }
  };

  const resetQuiz = () => {
    setCurrentQuiz(null);
    setCurrentQuestionIndex(0);
    setScore(0);
    setShowResults(false);
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Top Header */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backButton}
        >
          <Text style={styles.backArrow}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>AI Test</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {!currentQuiz ? (
          <>
            <GlassCard style={{ padding: 22 }}>
              <View style={styles.cardHeader}>
                <Text style={styles.sectionTitle}>Select Source Material</Text>
                <Text style={styles.sectionSubtitle}>
                  Choose a text from your library to generate a dynamic test.
                </Text>
              </View>

              {(library || []).length === 0 ? (
                <View style={styles.emptyState}>
                  <Text style={styles.emptyStateText}>
                    No books in your library yet.
                  </Text>
                </View>
              ) : (
                library.map((book) => {
                  const isSelected = selectedBook?.id === book.id;
                  return (
                    <TouchableOpacity
                      key={book.id}
                      activeOpacity={0.8}
                      onPress={() => setSelectedBook(book)}
                      style={[
                        styles.bookItem,
                        isSelected ? styles.bookSelected : styles.bookUnselected,
                      ]}
                    >
                      <Text style={{ fontSize: 18, marginRight: 12 }}>📘</Text>
                      <Text
                        style={[
                          styles.bookName,
                          isSelected && { color: "white", fontWeight: "700" },
                        ]}
                      >
                        {book.name}
                      </Text>
                    </TouchableOpacity>
                  );
                })
              )}
            </GlassCard>

            <GradientButton
              title="Generate Quiz"
              onPress={() => selectedBook && generateQuiz(selectedBook)}
              disabled={!selectedBook || isLoading}
            />

            {isLoading && (
              <View style={styles.loadingBox}>
                <ActivityIndicator size="large" color="#6366f1" />
                <Text style={styles.loadingText}>Synthesizing questions...</Text>
              </View>
            )}
          </>
        ) : showResults ? (
          <GlassCard style={styles.resultsCard}>
            <Text style={styles.resultsHeader}>Assessment Complete</Text>
            
            <View style={styles.scoreCircle}>
              <Text style={styles.scoreBig}>{score}</Text>
              <Text style={styles.scoreTotal}>/ {currentQuiz.length}</Text>
            </View>

            <Text style={styles.feedbackText}>
              {score === currentQuiz.length 
                ? "Flawless synthesis. High semantic retention." 
                : "Review the source text and re-test your vectors."}
            </Text>

            <View style={styles.resultActions}>
              <GradientButton title="Retake This Quiz" onPress={resetQuiz} />
              <TouchableOpacity
                onPress={() => {
                  resetQuiz();
                  setSelectedBook(null);
                }}
                style={styles.secondaryBtn}
              >
                <Text style={styles.secondaryBtnText}>Choose Different Book</Text>
              </TouchableOpacity>
            </View>
          </GlassCard>
        ) : (
          <GlassCard style={{ padding: 24 }}>
            <View style={styles.quizHeader}>
              <Text style={styles.questionCounter}>
                QUESTION {currentQuestionIndex + 1} / {currentQuiz.length}
              </Text>
              <View style={styles.liveBadge}>
                <Text style={styles.liveBadgeText}>TESTING</Text>
              </View>
            </View>

            <Text style={styles.questionPrompt}>
              {currentQuiz[currentQuestionIndex].question}
            </Text>

            <View style={styles.optionsList}>
              {currentQuiz[currentQuestionIndex].options.map((option, index) => {
                const letter = String.fromCharCode(65 + index); // Turns 0,1,2 into A,B,C
                return (
                  <TouchableOpacity
                    key={index}
                    activeOpacity={0.7}
                    onPress={() => handleAnswer(option)}
                    style={styles.optionBox}
                  >
                    <View style={styles.optionLetterBox}>
                      <Text style={styles.optionLetter}>{letter}</Text>
                    </View>
                    <Text style={styles.optionText}>{option}</Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </GlassCard>
        )}
      </ScrollView>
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
    justifyContent: "space-between",
    paddingHorizontal: 20,
    marginTop: 10,
  },
  backButton: {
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

  scrollContent: {
    padding: 20,
    gap: 20,
    paddingBottom: 40,
  },
  cardHeader: { marginBottom: 20 },
  sectionTitle: { color: "white", fontSize: 20, fontWeight: "700" },
  sectionSubtitle: { color: "#64748b", fontSize: 13, marginTop: 4 },

  emptyState: { padding: 30, alignItems: "center", borderColor: "#1e293b", borderWidth: 1, borderRadius: 12, borderStyle: "dashed" },
  emptyStateText: { color: "#64748b", fontStyle: "italic" },

  bookItem: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    borderRadius: 14,
    marginBottom: 10,
    borderWidth: 1.5,
  },
  bookSelected: {
    backgroundColor: "#6366f120", // The Indigo from your FAB
    borderColor: "#6366f1",
  },
  bookUnselected: {
    backgroundColor: "#0f172a",
    borderColor: "#1e293b",
  },
  bookName: { color: "#cbd5e1", fontSize: 15, fontWeight: "500" },

  loadingBox: { alignItems: "center", marginTop: 20, gap: 12 },
  loadingText: { color: "#6366f1", fontWeight: "600", fontSize: 14 },

  quizHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 16 },
  questionCounter: { color: "#6366f1", fontSize: 12, fontWeight: "800", letterSpacing: 1.2 },
  liveBadge: { backgroundColor: "#6366f120", paddingHorizontal: 8, paddingVertical: 4, borderRadius: 6, borderWidth: 1, borderColor: "#6366f150" },
  liveBadgeText: { color: "#6366f1", fontSize: 9, fontWeight: "900" },

  questionPrompt: { color: "white", fontSize: 21, fontWeight: "600", lineHeight: 30, marginBottom: 28 },
  optionsList: { gap: 12 },
  
  optionBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#0f172a",
    padding: 16,
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: "#1e293b",
  },
  optionLetterBox: { width: 28, height: 28, borderRadius: 8, backgroundColor: "#1e293b", alignItems: "center", justifyContent: "center", marginRight: 14 },
  optionLetter: { color: "#818cf8", fontWeight: "800", fontSize: 13 },
  optionText: { color: "#f8fafc", fontSize: 15, flex: 1, lineHeight: 22 },

  resultsCard: { padding: 30, alignItems: "center" },
  resultsHeader: { color: "white", fontSize: 24, fontWeight: "800" },
  scoreCircle: { width: 140, height: 140, borderRadius: 70, backgroundColor: "#6366f115", borderWidth: 3, borderColor: "#6366f1", alignItems: "center", justifyContent: "center", marginVertical: 24 },
  scoreBig: { color: "#818cf8", fontSize: 48, fontWeight: "900" },
  scoreTotal: { color: "#64748b", fontSize: 14, fontWeight: "700", marginTop: -4 },
  feedbackText: { color: "#94a3b8", textAlign: "center", fontSize: 14, marginBottom: 30, paddingHorizontal: 10 },
  
  resultActions: { width: "100%", gap: 12 },
  secondaryBtn: { padding: 16, alignItems: "center", borderRadius: 14, backgroundColor: "#0f172a", borderWidth: 1, borderColor: "#1e293b" },
  secondaryBtnText: { color: "#94a3b8", fontWeight: "600", fontSize: 15 },
});
