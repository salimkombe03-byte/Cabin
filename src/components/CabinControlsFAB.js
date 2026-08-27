import React, { useState, useEffect, useRef } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Animated,
  Modal,
  Pressable,
  Dimensions,
  StyleSheet,
  PanResponder,
} from "react-native";
import GlassCard from "./GlassCard";
import {
  BookOpen,
  CreditCard,
  Brain,
  ClipboardCheck,
  MessageSquare,
  PlayCircle,
  House,
  X,
  ArrowLeft,
} from "lucide-react-native";

const { width, height } = Dimensions.get("window");

const DISMISS_THRESHOLD = 120; // how far you need to drag down to close

const CabinControlsFAB = ({ navigation }) => {
  const [showFAB, setShowFAB] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const modalTranslateY = useRef(new Animated.Value(0)).current;

  // Show FAB after 7 seconds with fade-in
  useEffect(() => {
    const timer = setTimeout(() => {
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }).start();
      setShowFAB(true);
    }, 7000);

    return () => clearTimeout(timer);
  }, [fadeAnim]);

  // Reset modal position whenever it opens
  useEffect(() => {
    if (showMenu) {
      modalTranslateY.setValue(0);
    }
  }, [showMenu, modalTranslateY]);

  const closeMenu = () => {
    setShowMenu(false);
  };

  // PanResponder for swipe-down-to-dismiss
  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: (_, gestureState) => {
        // Only claim the gesture if the user is clearly dragging vertically
        return Math.abs(gestureState.dy) > 8 && Math.abs(gestureState.dy) > Math.abs(gestureState.dx);
      },
      onPanResponderMove: (_, gestureState) => {
        // Only allow dragging downward
        if (gestureState.dy > 0) {
          modalTranslateY.setValue(gestureState.dy);
        }
      },
      onPanResponderRelease: (_, gestureState) => {
        if (gestureState.dy > DISMISS_THRESHOLD || gestureState.vy > 1.2) {
          // Animate out then close
          Animated.timing(modalTranslateY, {
            toValue: height,
            duration: 220,
            useNativeDriver: true,
          }).start(() => {
            closeMenu();
            modalTranslateY.setValue(0);
          });
        } else {
          // Snap back
          Animated.spring(modalTranslateY, {
            toValue: 0,
            useNativeDriver: true,
            bounciness: 6,
          }).start();
        }
      },
    })
  ).current;

  const aiTools = [
    { title: "AI Glossary", Icon: BookOpen, color: "#00f5ff", route: "Glossary" },
    { title: "AI Flashcards", Icon: CreditCard, color: "#ff00ff", route: "Flashcards" },
    { title: "AI View", Icon: Brain, color: "#8b5cf6", route: "AIWorkspace" },
    { title: "AI Test", Icon: ClipboardCheck, color: "#00ff9f", route: "Quizzes" },
    { title: "Ask Chart", Icon: MessageSquare, color: "#38bdf8", route: "Charts" },
    { title: "YouTube", Icon: PlayCircle, color: "#f59e0b", route: "YouTubeImportScreen" },
  ];

  return (
    <>
      {/* Floating Action Button */}
      {showFAB && (
        <Animated.View style={[styles.fabContainer, { opacity: fadeAnim }]}>
          <TouchableOpacity
            onPress={() => setShowMenu(true)}
            style={styles.fab}
            activeOpacity={0.8}
          >
            <House size={28} color="#00f5ff" strokeWidth={2.5} />
          </TouchableOpacity>
        </Animated.View>
      )}

      {/* Cabin Controls Modal */}
      <Modal
        visible={showMenu}
        transparent
        animationType="fade"
        onRequestClose={closeMenu}
      >
        <Pressable style={styles.modalOverlay} onPress={closeMenu}>
          {/* Stop propagation so dragging the card doesn’t close via overlay */}
          <Pressable>
            <Animated.View
              style={[
                styles.cardWrapper,
                { transform: [{ translateY: modalTranslateY }] },
              ]}
              {...panResponder.panHandlers}
            >
              <GlassCard style={styles.card}>
                {/* Drag handle indicator */}
                <View style={styles.dragHandle} />

                {/* Header */}
                <View style={styles.header}>
                  <Text style={styles.headerTitle}>Cabin Controls</Text>
                  <TouchableOpacity onPress={closeMenu}>
                    <X size={24} color="#94a3b8" strokeWidth={2.5} />
                  </TouchableOpacity>
                </View>

                {/* AI Mode Subheader */}
                <View style={styles.subHeader}>
                  <TouchableOpacity onPress={closeMenu}>
                    <View style={styles.backRow}>
                      <ArrowLeft size={20} color="#94a3b8" strokeWidth={2.5} />
                      <Text style={styles.backText}>Back</Text>
                    </View>
                  </TouchableOpacity>
                  <Text style={styles.subHeaderTitle}>AI Mode</Text>
                </View>

                {/* Grid Layout */}
                <View style={styles.grid}>
                  {aiTools.map((tool) => {
                    const Icon = tool.Icon;
                    return (
                      <TouchableOpacity
                        key={tool.title}
                        onPress={() => {
                          closeMenu();
                          navigation.navigate(tool.route);
                        }}
                        style={[
                          styles.gridItem,
                          {
                            backgroundColor: `${tool.color}15`,
                            borderColor: tool.color,
                            shadowColor: tool.color,
                          },
                        ]}
                        activeOpacity={0.7}
                      >
                        <View
                          style={[
                            styles.iconCircle,
                            { backgroundColor: `${tool.color}20` },
                          ]}
                        >
                          <Icon size={30} color={tool.color} strokeWidth={2.5} />
                        </View>
                        <Text style={styles.gridItemText}>{tool.title}</Text>
                      </TouchableOpacity>
                    );
                  })}
                </View>

                <TouchableOpacity onPress={closeMenu} style={styles.closeBtn}>
                  <Text style={styles.closeText}>Close</Text>
                </TouchableOpacity>
              </GlassCard>
            </Animated.View>
          </Pressable>
        </Pressable>
      </Modal>
    </>
  );
};

const styles = StyleSheet.create({
  fabContainer: {
    position: "absolute",
    bottom: 30,
    right: 20,
    zIndex: 100,
  },
  fab: {
    width: 62,
    height: 62,
    borderRadius: 31,
    backgroundColor: "#0f172a",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#00f5ff",
    shadowColor: "#00f5ff",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.9,
    shadowRadius: 20,
    elevation: 15,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(2, 6, 23, 0.95)",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  cardWrapper: {
    width: width * 0.9,
    maxWidth: 420,
  },
  card: {
    borderRadius: 24,
    padding: 20,
    borderWidth: 1,
    borderColor: "#00f5ff30",
  },
  dragHandle: {
    alignSelf: "center",
    width: 40,
    height: 5,
    borderRadius: 3,
    backgroundColor: "#64748b",
    marginBottom: 16,
    opacity: 0.7,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  headerTitle: {
    color: "white",
    fontSize: 24,
    fontWeight: "700",
    textShadowColor: "#00f5ff80",
    textShadowRadius: 10,
  },
  subHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
  },
  backRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  backText: {
    color: "#94a3b8",
    marginLeft: 6,
  },
  subHeaderTitle: {
    color: "white",
    fontSize: 20,
    fontWeight: "600",
    marginLeft: 12,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  gridItem: {
    width: "48%",
    borderRadius: 18,
    padding: 18,
    alignItems: "center",
    borderWidth: 1.5,
    marginBottom: 12,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 12,
    elevation: 8,
  },
  iconCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 10,
  },
  gridItemText: {
    color: "white",
    fontSize: 15,
    fontWeight: "600",
    textAlign: "center",
  },
  closeBtn: {
    marginTop: 20,
    padding: 14,
    alignItems: "center",
  },
  closeText: {
    color: "#94a3b8",
    fontSize: 16,
    fontWeight: "500",
  },
});

export default CabinControlsFAB;
