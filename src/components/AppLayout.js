// src/components/AppLayout.js
import React from "react";
import { View } from "react-native";
import CabinControlsFAB from "./CabinControlsFAB";

const AppLayout = ({ children, navigation }) => {
  return (
    <View style={{ flex: 1 }}>
      {children}
      <CabinControlsFAB navigation={navigation} />
    </View>
  );
};

export default AppLayout;
