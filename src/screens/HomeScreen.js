// src/screens/HomeScreen.js

import React, { useState, useMemo } from "react";
import {
  Text,
  ScrollView,
  Alert,
  ActivityIndicator,
} from "react-native";

import GlassCard from "../components/GlassCard";
import GradientButton from "../components/GradientButton";
import HomeCard from "../components/HomeCard";

import { pickPdf } from "../services/PdfPicker";
import { extractTextFromPdf } from "../services/PDFTextExtractor";
import { useCabinStore } from "../store/useCabinStore";

export default function HomeScreen({ navigation }) {
  const { library = [], addBook } = useCabinStore();
  const [isImporting, setIsImporting] = useState(false);

  const recentBook = useMemo(() => {
    if (!library.length) return null;

    return [...library]
      .filter((book) => book.lastOpened)
      .sort(
        (a, b) =>
          new Date(b.lastOpened) - new Date(a.lastOpened)
      )[0] ?? null;
  }, [library]);

  const importPdf = async () => {
    if (isImporting) return;

    try {
      setIsImporting(true);

      const pdf = await pickPdf();
      if (!pdf) return;

      const exists = library.some((book) => book.name === pdf.name);
      if (exists) {
        navigation.navigate("Library");
        return;
      }

      const extractedText = await extractTextFromPdf(pdf.uri);

      await addBook({
        id: Date.now().toString(),
        name: pdf.name,
        uri: pdf.uri,
        size: pdf.size,
        addedAt: new Date().toISOString(),
        progress: 0,
        lastOpened: null,
        extractedText,
        summary: "",
        flashcards: [],
        quizzes: [],
      });

      navigation.navigate("Library");
    } catch (error) {
      Alert.alert(
        "Import Failed",
        error?.message || "Could not import the PDF."
      );
    } finally {
      setIsImporting(false);
    }
  };

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: "#020617" }}
      contentContainerStyle={{ padding: 20, gap: 20 }}
      showsVerticalScrollIndicator={false}
    >
      <Text
        style={{
          color: "white",
          fontSize: 36,
          fontWeight: "800",
        }}
      >
        Cabin
      </Text>

      {/* Continue Reading */}
      <GlassCard>
        <Text
          style={{
            color: "white",
            fontSize: 22,
            fontWeight: "700",
          }}
        >
          Continue Reading
        </Text>

        {recentBook ? (
          <>
            <Text
              style={{
                color: "#94a3b8",
                marginTop: 8,
              }}
            >
              {recentBook.name}
            </Text>

            <GradientButton
              title="Resume Reading"
              onPress={() =>
                navigation.navigate("Reader", { book: recentBook })
              }
              style={{ marginTop: 12 }}
            />
          </>
        ) : (
          <Text
            style={{
              color: "#94a3b8",
              marginTop: 8,
            }}
          >
            Your study library lives here.
          </Text>
        )}
      </GlassCard>

      {/* Study Toolkit */}
      <HomeCard navigation={navigation} />

      {/* Library */}
      <GlassCard>
        <Text
          style={{
            color: "white",
            marginBottom: 14,
            fontSize: 18,
            fontWeight: "700",
          }}
        >
          Library
        </Text>

        <GradientButton
          title="Open Library"
          onPress={() => navigation.navigate("Library")}
          disabled={isImporting}
        />

        <GradientButton
          title={isImporting ? "Importing PDF..." : "Import PDF"}
          onPress={importPdf}
          disabled={isImporting}
          style={{ marginTop: 12 }}
          rightIcon={
            isImporting ? (
              <ActivityIndicator color="white" size="small" />
            ) : null
          }
        />
      </GlassCard>
    </ScrollView>
  );
}
