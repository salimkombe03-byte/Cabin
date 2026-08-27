import React from "react";
import { View } from "react-native";

export default function GlassCard({
  children,
  style,
}) {
  return (
    <View
      style={[
        {
          backgroundColor:
            "rgba(15,23,42,0.85)",

          borderWidth: 1,

          borderColor:
            "rgba(255,255,255,0.08)",

          borderRadius: 28,

          padding: 20,

          shadowColor: "#000",

          shadowOpacity: 0.35,

          shadowRadius: 20,

          elevation: 8,
        },
        style,
      ]}
    >
      {children}
    </View>
  );
}
