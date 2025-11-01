import { View, Text, Button, StyleSheet } from "react-native";
import React from "react";
import WorkingView from "../components/WorkingView";
import { useNavigation } from "@react-navigation/native";
import { FontFamily } from "../components/FontProvider";

const Login = () => {
  const navigation = useNavigation();
  const styles = makeStyles();
  return (
    <WorkingView>
      <Text style={styles.texstyle}>Login</Text>
      <Button
        onPress={() => navigation.navigate(ScreenTypes.HOME)}
        title="Goto home"
      />
    </WorkingView>
  );
};

const makeStyles = () => {
  return StyleSheet.create({
    texstyle: {
      fontFamily: FontFamily.UrbanistBold,
      fontSize: 40,
    },
  });
};

export default Login;
