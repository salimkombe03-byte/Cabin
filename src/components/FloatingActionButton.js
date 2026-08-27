import React from "react";

import {
  TouchableOpacity,
} from "react-native";

import {
  Settings,
} from "lucide-react-native";

export default function FloatingActionButton({
  onPress,
}) {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={{
        position: "absolute",
        right: 24,
        bottom: 32,

        width: 64,
        height: 64,

        borderRadius: 32,

        backgroundColor: "#0ea5e9",

        justifyContent: "center",
        alignItems: "center",

        elevation: 10,
      }}
    >
      <Settings
        color="white"
        size={28}
      />
    </TouchableOpacity>
  );
}
