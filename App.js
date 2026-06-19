import React, {
  useEffect,
} from "react";

import {
  NavigationContainer,
} from "@react-navigation/native";

import {
  createNativeStackNavigator,
} from "@react-navigation/native-stack";

import {
  initializeLibrary,
  loadLibrary,
} from "./src/services/LibraryServices";

import {
  useCabinStore,
} from "./src/store/useCabinStore";

import HomeScreen from "./src/screens/HomeScreen";
import LibraryScreen from "./src/screens/LibraryScreen";
import ReaderScreen from "./src/screens/ReaderScreen";

const Stack =
  createNativeStackNavigator();

export default function App() {
  const setLibrary =
    useCabinStore(
      (state) => state.setLibrary
    );

  useEffect(() => {
    async function boot() {
      try {
        await initializeLibrary();

        const books =
          await loadLibrary();

        setLibrary(books || []);

        console.log(
          "Loaded books:",
          books?.length || 0
        );
      } catch (error) {
        console.error(
          "Library initialization failed:",
          error
        );
      }
    }

    boot();
  }, [setLibrary]);

  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
        }}
      >
        <Stack.Screen
          name="Home"
          component={HomeScreen}
        />

        <Stack.Screen
          name="Library"
          component={LibraryScreen}
        />

        <Stack.Screen
          name="Reader"
          component={ReaderScreen}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
