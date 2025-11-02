import { View, Text, ScrollView } from "react-native";
import React from "react";
import { useSafeAreaInsets } from "react-native-safe-area-context";
interface Props {
  children: React.ReactNode;
}
const WorkingView: React.FC<Props> = (props) => {
  const insets = useSafeAreaInsets();
  return (
    <ScrollView
      keyboardShouldPersistTaps="handled"
      contentContainerStyle={{ flex: 1, paddingTop: insets.top }}
    >
      {props.children}
    </ScrollView>
  );
};

export default WorkingView;
