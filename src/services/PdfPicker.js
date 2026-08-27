// src/services/PdfPicker.js
import * as DocumentPicker from "expo-document-picker";

export async function pickPdf() {
  try {
    const result = await DocumentPicker.getDocumentAsync({
      type: "application/pdf",
      copyToCacheDirectory: true,   // Good for temporary access
      multiple: false,              // Explicit is better
    });

    if (result.canceled || !result.assets?.length) {
      return null;
    }

    const asset = result.assets[0];

    // Optional: basic validation
    if (!asset.uri || !asset.name?.toLowerCase().endsWith(".pdf")) {
      console.warn("Invalid PDF selected");
      return null;
    }

    return asset;
  } catch (error) {
    console.error("PDF Picker error:", error);
    return null;
  }
}
