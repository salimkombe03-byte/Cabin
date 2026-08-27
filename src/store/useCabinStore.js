import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const useCabinStore = create(
  persist(
    (set, get) => ({
      // 1. Initial State (Crucial: Prevents 'undefined' crashes)
      library: [], 
      decks: [],   

      // 2. Library Actions (Managing your PDFs/Notes)
      addBook: (newBook) => set((state) => ({ 
        library: [...state.library, newBook] 
      })),
      
      removeBook: (bookId) => set((state) => ({
        library: state.library.filter((book) => book.id !== bookId)
      })),

      updateBookLastOpened: (bookId) => set((state) => ({
        library: state.library.map((book) => 
          book.id === bookId ? { ...book, lastOpened: Date.now() } : book
        )
      })),

      // 3. Flashcard Actions (Offline Study System)
      addDeck: (newDeck) => set((state) => ({
        decks: [...state.decks, newDeck]
      })),

      removeDeck: (deckId) => set((state) => ({
        decks: state.decks.filter((deck) => deck.id !== deckId)
      })),

      // Clears the entire store (Useful for debugging or a "Reset App" button)
      clearStore: () => set({ library: [], decks: [] }),
    }),
    {
      name: 'cabin-offline-storage', // The key used in AsyncStorage
      storage: createJSONStorage(() => AsyncStorage), 
    }
  )
);
