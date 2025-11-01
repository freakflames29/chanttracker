import { View, Text } from "react-native";
import React from "react";
import WorkingView from "../components/WorkingView";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const Home = () => {
    const insets = useSafeAreaInsets()
  return (
    <WorkingView>
     <Text>Hi</Text>
    </WorkingView>
  );
};

export default Home;
