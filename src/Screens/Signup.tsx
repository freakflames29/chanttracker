import React from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ActivityIndicator,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Image,
} from "react-native";
import { useFormik } from "formik";
import * as Yup from "yup";
import { supabase } from "../utils/supabase";
import { useNavigation } from "@react-navigation/native";
import { ScreenTypes } from "../adapter/ScreenNames";
import { useBehavior } from "../hooks/useBehavior";
import { imagePath } from "../utils/imagepath";
import { FontFamily } from "../components/FontProvider";

// ✅ Validation Schema
const SignupSchema = Yup.object().shape({
  email: Yup.string()
    .email("Invalid email format")
    .required("Email is required"),
  password: Yup.string().required("Password is required"),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref("password"), ""], "Passwords must match")
    .required("Confirm your password"),
});

const Signup = () => {
  const navigation = useNavigation();

  const behavior = useBehavior();
  // ✅ Formik Setup
  const formik = useFormik({
    initialValues: { email: "", password: "", confirmPassword: "" },
    validationSchema: SignupSchema,
    onSubmit: async (values, { setSubmitting }) => {
      try {
        const { error } = await supabase.auth.signUp({
          email: values.email,
          password: values.password,
        });

        if (error) {
          Alert.alert("Signup Failed", error.message);
        } else {
          Alert.alert("Success", "Signup successful", [
            {
              text: "OK",
              onPress: () => navigation.navigate(ScreenTypes.LOGIN as never),
            },
          ]);
        }
      } catch (err) {
        Alert.alert("Error", "Something went wrong. Please try again.");
        console.error("Signup Error:", err);
      } finally {
        setSubmitting(false);
      }
    },
  });

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={behavior} keyboardVerticalOffset={20}>
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.imageSection}>
          <Image
            source={imagePath.krishna}
            style={{ width: "100%", height: "100%" }}
            resizeMode="cover"
          />
        </View>

        <View style={styles.content}>
          <Text style={styles.header}>Sign Up</Text>

          {/* Email Input */}
          <TextInput
            style={[
              styles.input,
              formik.errors.email && formik.touched.email
                ? styles.inputError
                : null,
            ]}
            placeholder="Email"
            keyboardType="email-address"
            autoCapitalize="none"
            onChangeText={formik.handleChange("email")}
            onBlur={formik.handleBlur("email")}
            value={formik.values.email}
            placeholderTextColor={"#000"}
          />
          {formik.touched.email && formik.errors.email && (
            <Text style={styles.errorText}>{formik.errors.email}</Text>
          )}

          {/* Password Input */}
          <TextInput
            style={[
              styles.input,
              formik.errors.password && formik.touched.password
                ? styles.inputError
                : null,
            ]}
            placeholder="Password"
            secureTextEntry
            onChangeText={formik.handleChange("password")}
            onBlur={formik.handleBlur("password")}
            value={formik.values.password}
            placeholderTextColor={"#000"}
          />
          {formik.touched.password && formik.errors.password && (
            <Text style={styles.errorText}>{formik.errors.password}</Text>
          )}

          {/* Confirm Password Input */}
          <TextInput
            style={[
              styles.input,
              formik.errors.confirmPassword && formik.touched.confirmPassword
                ? styles.inputError
                : null,
            ]}
            placeholder="Confirm Password"
            secureTextEntry
            onChangeText={formik.handleChange("confirmPassword")}
            onBlur={formik.handleBlur("confirmPassword")}
            value={formik.values.confirmPassword}
            placeholderTextColor={"#000"}
          />
          {formik.touched.confirmPassword && formik.errors.confirmPassword && (
            <Text style={styles.errorText}>
              {formik.errors.confirmPassword}
            </Text>
          )}

          {/* Sign Up Button */}
          <TouchableOpacity
            style={[
              styles.button,
              formik.isSubmitting && styles.buttonDisabled,
            ]}
            onPress={formik.handleSubmit as any}
            disabled={formik.isSubmitting}
          >
            {formik.isSubmitting ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.buttonText}>Sign Up</Text>
            )}
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => navigation.navigate(ScreenTypes.LOGIN as never)}
            disabled={formik.isSubmitting}
          >
            <Text style={styles.link}>Already have an account? Login</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default Signup;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // justifyContent: "center",
    // padding: 20,
    backgroundColor: "#fff",
  },
  content: {
    flex: 3,
    // backgroundColor: "red",
    padding: 20,
  },
  imageSection: {
    flex: 1,
    backgroundColor: "blue",
  },
  header: {
    fontSize: 30,
    fontFamily: FontFamily.UrbanistBold,
    // fontWeight: "700",
    textAlign: "center",
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 12,
    marginBottom: 10,
    color: "#000",
  },
  inputError: {
    borderColor: "#ff4444",
  },
  errorText: {
    color: "#ff4444",
    fontSize: 12,
    marginBottom: 8,
  },
  button: {
    backgroundColor: "#667eea",
    padding: 14,
    borderRadius: 8,
    alignItems: "center",
    marginVertical: 10,
  },
  buttonDisabled: {
    opacity: 0.7,
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  link: {
    color: "#667eea",
    textAlign: "center",
    marginTop: 10,
    fontSize: 14,
  },
});
