import React, { useState } from "react";

import {
  View,
  Text,
  TextInput,
  ScrollView,
  TouchableOpacity,
} from "react-native";

import GlassCard from "../components/GlassCard";
import GradientButton from "../components/GradientButton";

import {
  useCabinStore,
} from "../store/useCabinStore";

// Define a simple Book type (adjust based on your actual store structure)
type Book = {
  id: string | number;
  name: string;
  extractedText?: string;
  // Add other properties as needed
};

export default function AIWorkspaceScreen() {
  const [question, setQuestion] = useState("");
  const [response, setResponse] = useState("");
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const [mode, setMode] = useState<"chat" | "summary" | "quiz" | "flashcards">("chat");

  const library = useCabinStore((state) => state.library);

  async function askAI() {
    if (!selectedBook) {
      setResponse("Please select a book first.");
      return;
    }

    if (mode === "chat") {
      setResponse("Thinking...");
      setResponse(`Answer to: "${question}"\n\n[AI response about ${selectedBook.name} would appear here]`);
    }

    if (mode === "summary") {
      setResponse("Generating summary...");
      const result = await summarizeBook(selectedBook.extractedText || "");
      setResponse(result);
    }

    if (mode === "quiz") {
      setResponse("Creating quiz...");
      const result = await createQuiz(selectedBook.extractedText || "");
      setResponse(JSON.stringify(result, null, 2));
    }

    if (mode === "flashcards") {
      setResponse("Creating flashcards...");
      const result = await createFlashcards(selectedBook.extractedText || "");
      setResponse(JSON.stringify(result, null, 2));
    }
  }

  // Placeholder functions
  const summarizeBook = async (text: string) => {
    return "📖 Summary:\n\n" + (text ? text.substring(0, 400) + "..." : "No content available.");
  };

  const createQuiz = async (text: string) => {
    return [
      { question: "Sample quiz question 1?", options: ["A", "B", "C"], answer: "B" },
    ];
  };

  const createFlashcards = async (text: string) => {
    return [{ front: "What is the main concept?", back: "..." }];
  };

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: "#020617" }}
      contentContainerStyle={{ padding: 20, gap: 20 }}
    >
      <Text style={{ color: "white", fontSize: 32, fontWeight: "800" }}>
        AI Workspace
      </Text>

      {/* Available Books */}
      <GlassCard>
        <Text style={{ color: "white", fontWeight: "700", marginBottom: 12 }}>
          Available Books
        </Text>

        {library.map((book: Book) => (
          <TouchableOpacity
            key={book.id}
            onPress={() => setSelectedBook(book)}
            style={{ marginBottom: 8 }}
          >
            <Text
              style={{
                color: selectedBook?.id === book.id ? "#06b6d4" : "#94a3b8",
                fontWeight: selectedBook?.id === book.id ? "600" : "400",
              }}
            >
              • {book.name}
            </Text>
          </TouchableOpacity>
        ))}
      </GlassCard>

      {/* Mode Selection */}
      <GlassCard>
        <Text style={{ color: "white", fontSize: 20, fontWeight: "700", marginBottom: 12 }}>
          AI Study Tools
        </Text>

        <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 10 }}>
          <GradientButton title="Chat" onPress={() => setMode("chat")} />
          <GradientButton title="Summary" onPress={() => setMode("summary")} />
          <GradientButton title="Quiz" onPress={() => setMode("quiz")} />
          <GradientButton title="Flashcards" onPress={() => setMode("flashcards")} />
        </View>
      </GlassCard>

      <GlassCard>
        <TextInput
          placeholder={
            mode === "chat"
              ? "Ask anything about the selected book..."
              : "Additional instructions (optional)"
          }
          placeholderTextColor="#64748b"
          value={question}
          onChangeText={setQuestion}
          multiline
          style={{ color: "white", minHeight: 120 }}
        />
      </GlassCard>

      <GradientButton
        title={`Ask AI - ${mode.charAt(0).toUpperCase() + mode.slice(1)}`}
        onPress={askAI}
      />

      {response ? (
        <GlassCard>
          <Text style={{ color: "white", lineHeight: 24 }}>
            {response}
          </Text>
        </GlassCard>
      ) : null}
    </ScrollView>
  );
}
