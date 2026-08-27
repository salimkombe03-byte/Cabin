// src/services/LibraryServices.js
import * as FileSystem from 'expo-file-system';

// ... existing ensureLibraryDir and savePdf ...

export async function linkPdf(asset) {
  try {
    console.log('🔗 Linking original PDF:', asset.name);

    // For better persistence, you can still copy to cache if needed
    if (asset.copyToCacheDirectory && asset.uri.startsWith('file://')) {
      const cachedUri = asset.uri; // already cached by picker
      return cachedUri;
    }

    return asset.uri; // Use original URI directly
  } catch (error) {
    console.error('Link PDF failed:', error);
    throw error;
  }
}
