import React, { useEffect, useState } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import NetInfo from "@react-native-community/netinfo";

// Screen Imports
import HomeScreen from "./src/screens/HomeScreen";
import LibraryScreen from "./src/screens/LibraryScreen";
import ReaderScreen from "./src/screens/ReaderScreen";
import AIWorkspaceScreen from "./src/screens/AIWorkspaceScreen";
import FlashcardScreen from './src/screens/FlashcardScreen';
import GlossaryScreen from './src/screens/GlossaryScreen';
import ChatScreen from './src/screens/ChatScreen';
import YouTubeImportScreen from './src/screens/YouTubeImportScreen';
import QuizScreen from "./src/screens/QuizScreen";

// Layout & Global State
import AppLayout from "./src/components/AppLayout";
import { OfflineProvider } from "./src/context/OfflineContext";

const Stack = createNativeStackNavigator();

export default function App() {
  const [isConnected, setIsConnected] = useState(true);

  useEffect(() => {
    // Listen for network changes
    const unsubscribe = NetInfo.addEventListener(state => {
      setIsConnected(state.isConnected && state.isInternetReachable !== false);
    });

    return () => unsubscribe();
  }, []);

  return (
    <NavigationContainer>
      <OfflineProvider isConnected={isConnected}>
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          <Stack.Screen name="Home">
            {(props) => (
              <AppLayout navigation={props.navigation}>
                <HomeScreen {...props} isConnected={isConnected} />
              </AppLayout>
            )}
          </Stack.Screen>

          <Stack.Screen name="Library">
            {(props) => (
              <AppLayout navigation={props.navigation}>
                <LibraryScreen {...props} isConnected={isConnected} />
              </AppLayout>
            )}
          </Stack.Screen>

          <Stack.Screen name="Reader">
            {(props) => (
              <AppLayout navigation={props.navigation}>
                <ReaderScreen {...props} isConnected={isConnected} />
              </AppLayout>
            )}
          </Stack.Screen>

          <Stack.Screen name="AIWorkspace">
            {(props) => (
              <AppLayout navigation={props.navigation}>
                <AIWorkspaceScreen {...props} isConnected={isConnected} />
              </AppLayout>
            )}
          </Stack.Screen>

          <Stack.Screen name="Flashcards" component={FlashcardScreen} />
          <Stack.Screen name="Chat" component={ChatScreen} />
          <Stack.Screen name="Glossary" component={GlossaryScreen} />
          <Stack.Screen name="YouTubeImport" component={YouTubeImportScreen} />
          <Stack.Screen name="Quizzes" component={QuizScreen} />
        </Stack.Navigator>
      </OfflineProvider>
    </NavigationContainer>
  );
}
