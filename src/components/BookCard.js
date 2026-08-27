import React from "react";

import {
  TouchableOpacity,
  Text,
  View,
} from "react-native";

import {
  FileText,
} from "lucide-react-native";

export default function BookCard({
  title,
  onPress,
}) {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={{
        backgroundColor: "#111827",

        borderRadius: 24,

        padding: 20,

        marginBottom: 14,

        flexDirection: "row",

        alignItems: "center",
      }}
    >
      <FileText
        color="#06b6d4"
        size={28}
      />

      <View
        style={{
          marginLeft: 12,
          flex: 1,
        }}
      >
        <Text
          numberOfLines={1}
          style={{
            color: "white",
            fontSize: 16,
            fontWeight: "600",
          }}
        >
          {title}
        </Text>
      </View>
    </TouchableOpacity>
  );
}
