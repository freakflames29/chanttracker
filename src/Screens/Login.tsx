import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";
import { supabase } from "../utils/supabase";
import { FontFamily } from "../components/FontProvider";
import WorkingView from "../components/WorkingView"; // your wrapper component
import { useNavigation } from "@react-navigation/native";
import { ScreenTypes } from "../adapter/ScreenNames";
import { Toast } from "toastify-react-native";
import ToastManager from "toastify-react-native/components/ToastManager";

const Login = () => {
  const navigation = useNavigation();
  const styles = makeStyles();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleLogin() {
    setLoading(true);
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    setLoading(false);

    if (error) {
      console.log("Error is>>>>>", error);
      Alert.alert("Login Failed", error.message);
    } else {
      Toast.show({
        type: "success",
        text1: "Login Done",
        position: "top",
        visibilityTime: 1000,
      });
      navigation.navigate(ScreenTypes.HOME as never); // assuming you have a Home screen
    }
  }

  return (
    <WorkingView>
      <Text style={styles.title}>Login</Text>

      <TextInput
        style={styles.input}
        placeholder="Email"
        value={email}
        placeholderTextColor={"#000"}
        onChangeText={setEmail}
        autoCapitalize="none"
        keyboardType="email-address"
      />

      <TextInput
        style={styles.input}
        placeholderTextColor={"#000"}
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />

      <TouchableOpacity
        onPress={handleLogin}
        disabled={loading}
        style={[styles.button, loading && { opacity: 0.6 }]}
      >
        <Text style={styles.buttonText}>
          {loading ? "Logging in..." : "Login"}
        </Text>
      </TouchableOpacity>
      <Text
        onPress={() => navigation.navigate(ScreenTypes.SIGNUP as never)}
        style={styles.button}
      >
        <Text style={styles.buttonText}>Signup</Text>
      </Text>

      <ToastManager />
    </WorkingView>
  );
};

const makeStyles = () =>
  StyleSheet.create({
    title: {
      fontFamily: FontFamily.UrbanistBold,
      fontSize: 40,
      textAlign: "center",
      marginVertical: 40,
    },
    input: {
      fontFamily: FontFamily.UrbanistRegular,
      borderWidth: 1,
      borderColor: "#ccc",
      padding: 12,
      marginVertical: 10,
      borderRadius: 10,
      width: "80%",
      alignSelf: "center",
      color: "#000",
    },
    button: {
      backgroundColor: "#1E90FF",
      padding: 15,
      borderRadius: 10,
      width: "80%",
      alignSelf: "center",
      marginTop: 20,
      alignItems: "center",
    },
    buttonText: {
      fontFamily: FontFamily.UrbanistBold,
      color: "#fff",
      fontSize: 18,
    },
  });

export default Login;
