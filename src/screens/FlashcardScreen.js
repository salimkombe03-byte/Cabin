// src/screens/FlashcardScreen.js
import React, { useState, useRef } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Animated,
  Dimensions,
  StyleSheet,
  SafeAreaView,
} from "react-native";

const { width } = Dimensions.get("window");

// Placeholder AI deck — plug your real state/API data in here later
const SAMPLE_DECK = [
  {
    question: "What is an LLM?",
    answer: "Large Language Model: A deep learning algorithm trained on massive text datasets to recognize, translate, predict, and generate human-like text.",
  },
  {
    question: "Define 'Hallucination' in AI",
    answer: "When a model generates logically flawed, fabricated, or entirely untrue information, but presents it with absolute factual confidence.",
  },
  {
    question: "What is RAG?",
    answer: "Retrieval-Augmented Generation: An architecture that hands an LLM custom, verified data outside its training cutoff to answer a specific prompt.",
  },
  {
    question: "What is the difference between Epoch and Batch?",
    answer: "An Epoch is one complete pass of the entire training dataset through the algorithm. A Batch is a subdivided chunk of that dataset processed in one go.",
  },
];

const FlashcardScreen = ({ navigation }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const flipAnim = useRef(new Animated.Value(0)).current;

  const currentCard = SAMPLE_DECK[currentIndex];

  const triggerFlip = () => {
    Animated.spring(flipAnim, {
      toValue: isFlipped ? 0 : 180,
      friction: 8,
      tension: 10,
      useNativeDriver: true,
    }).start();
    setIsFlipped(!isFlipped);
  };

  const handleNext = () => {
    if (currentIndex < SAMPLE_DECK.length - 1) {
      if (isFlipped) {
        flipAnim.setValue(0); 
        setIsFlipped(false);
      }
      setCurrentIndex((prev) => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      if (isFlipped) {
        flipAnim.setValue(0);
        setIsFlipped(false);
      }
      setCurrentIndex((prev) => prev - 1);
    }
  };

  // --- 3D & Opacity Interpolations (The Android Fix) ---
  const frontRotateY = flipAnim.interpolate({
    inputRange: [0, 180],
    outputRange: ["0deg", "180deg"],
  });

  const backRotateY = flipAnim.interpolate({
    inputRange: [0, 180],
    outputRange: ["180deg", "360deg"], 
  });

  const frontOpacity = flipAnim.interpolate({
    inputRange: [0, 89, 90, 180],
    outputRange: [1, 1, 0, 0],
  });

  const backOpacity = flipAnim.interpolate({
    inputRange: [0, 89, 90, 180],
    outputRange: [0, 0, 1, 1],
  });

  return (
    <SafeAreaView style={styles.container}>
      {/* Top Bar */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backButton}
        >
          <Text style={styles.backArrow}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>AI Flashcards</Text>
        <View style={{ width: 40 }} />
      </View>

      {/* Progress Tracker */}
      <View style={styles.progressContainer}>
        <Text style={styles.progressText}>
          Card {currentIndex + 1} of {SAMPLE_DECK.length}
        </Text>
        <View style={styles.progressBarBg}>
          <View
            style={[
              styles.progressBarFill,
              { width: `${((currentIndex + 1) / SAMPLE_DECK.length) * 100}%` },
            ]}
          />
        </View>
      </View>

      {/* Card Arena */}
      <View style={styles.cardArena}>
        <TouchableOpacity
          activeOpacity={0.9}
          onPress={triggerFlip}
          style={styles.cardWrapper}
        >
          {/* FRONT OF CARD (Question) */}
          <Animated.View
            style={[
              styles.card,
              styles.cardFront,
              { 
                opacity: frontOpacity,
                transform: [{ perspective: 1000 }, { rotateY: frontRotateY }] 
              },
            ]}
          >
            <View style={styles.cardHeader}>
              <Text style={styles.cardType}>QUESTION</Text>
              <Text style={styles.tapToFlip}>Tap to flip 🔀</Text>
            </View>
            <Text style={styles.questionText}>{currentCard.question}</Text>
          </Animated.View>

          {/* BACK OF CARD (Answer) */}
          <Animated.View
            style={[
              styles.card,
              styles.cardBack,
              { 
                opacity: backOpacity,
                transform: [{ perspective: 1000 }, { rotateY: backRotateY }] 
              },
            ]}
          >
            <View style={styles.cardHeader}>
              <Text style={[styles.cardType, { color: "#ec4899" }]}>ANSWER</Text>
              <Text style={styles.tapToFlip}>Tap to flip 🔀</Text>
            </View>
            <Text style={styles.answerText}>{currentCard.answer}</Text>
          </Animated.View>
        </TouchableOpacity>
      </View>

      {/* Bottom Navigation Controls */}
      <View style={styles.controls}>
        <TouchableOpacity
          style={[styles.navBtn, currentIndex === 0 && styles.disabledBtn]}
          onPress={handlePrev}
          disabled={currentIndex === 0}
        >
          <Text style={styles.navBtnText}>Previous</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.navBtn, 
            styles.nextBtn, 
            currentIndex === SAMPLE_DECK.length - 1 && styles.disabledBtn
          ]}
          onPress={handleNext}
          disabled={currentIndex === SAMPLE_DECK.length - 1}
        >
          <Text style={[styles.navBtnText, { color: "white" }]}>Next Card</Text>
        </TouchableOpacity>
      </View>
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
  backArrow: {
    color: "#94a3b8",
    fontSize: 20,
    fontWeight: "bold",
    lineHeight: 22,
  },
  headerTitle: {
    color: "white",
    fontSize: 18,
    fontWeight: "700",
  },
  progressContainer: {
    paddingHorizontal: 25,
    marginTop: 25,
  },
  progressText: {
    color: "#94a3b8",
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 8,
  },
  progressBarBg: {
    height: 6,
    backgroundColor: "#1e293b",
    borderRadius: 3,
    overflow: "hidden",
  },
  progressBarFill: {
    height: "100%",
    backgroundColor: "#ec4899", 
    borderRadius: 3,
  },
  cardArena: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },
  cardWrapper: {
    width: width * 0.86,
    height: 400,
  },
  card: {
    position: "absolute",
    width: "100%",
    height: "100%",
    borderRadius: 24,
    padding: 28,
    backgroundColor: "#0f172a",
    borderWidth: 2,
    backfaceVisibility: "hidden", 
    justifyContent: "space-between",
  },
  cardFront: {
    borderColor: "#38bdf840",
    shadowColor: "#38bdf8",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.15,
    shadowRadius: 20,
    elevation: 8,
  },
  cardBack: {
    borderColor: "#ec489950",
    backgroundColor: "#111827",
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  cardType: {
    color: "#38bdf8",
    fontSize: 12,
    fontWeight: "800",
    letterSpacing: 1.5,
  },
  tapToFlip: {
    color: "#64748b",
    fontSize: 12,
  },
  questionText: {
    color: "white",
    fontSize: 26,
    fontWeight: "700",
    textAlign: "center",
    lineHeight: 34,
    marginBottom: 20,
  },
  answerText: {
    color: "#f8fafc",
    fontSize: 19,
    fontWeight: "400",
    textAlign: "center",
    lineHeight: 28,
    marginBottom: 20,
  },
  controls: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 25,
    paddingBottom: 40,
    gap: 15,
  },
  navBtn: {
    flex: 1,
    height: 54,
    borderRadius: 16,
    backgroundColor: "#1e293b",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#334155",
  },
  nextBtn: {
    backgroundColor: "#ec4899",
    borderColor: "#f43f5e",
  },
  navBtnText: {
    color: "#e2e8f0",
    fontSize: 16,
    fontWeight: "600",
  },
  disabledBtn: {
    opacity: 0.4,
  },
});

export default FlashcardScreen;
