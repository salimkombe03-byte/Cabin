import React from "react";

import {
  TouchableOpacity,
  Text,
} from "react-native";

import {
  LinearGradient,
} from "expo-linear-gradient";

export default function GradientButton({
  title,
  onPress,
}) {
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.9}
    >
      <LinearGradient
        colors={[
          "#06b6d4",
          "#3b82f6",
        ]}
        style={{
          padding: 16,
          borderRadius: 16,
          alignItems: "center",
        }}
      >
        <Text
          style={{
            color: "white",
            fontWeight: "700",
          }}
        >
          {title}
        </Text>
      </LinearGradient>
    </TouchableOpacity>
  );
}
