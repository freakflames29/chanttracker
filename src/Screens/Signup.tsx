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
import { CommonActions, useNavigation } from "@react-navigation/native";
import { ScreenTypes } from "../adapter/ScreenNames";
import { useBehavior } from "../hooks/useBehavior";
import { imagePath } from "../utils/imagepath";
import { FontFamily } from "../components/FontProvider";
import { Colors } from "../adapter/Colors";
import { useAppDispatch } from "../redux/useAppDispatch";
import { authActions } from "../redux/slices/authSlice";
import { ToastMessage } from "../adapter/ToastMessage";
import CustomTextInput from "../components/CustomTextInput";

// ✅ Validation Schema
const SignupSchema = Yup.object().shape({
  email: Yup.string()
    .email("Invalid email format")
    .required("Email is required"),
  password: Yup.string().required("Password is required"),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref("password")], "Passwords must match")
    .required("Confirm your password"),
});

const Signup = () => {
  const navigation = useNavigation();
  const dispatch = useAppDispatch();
  const behavior = useBehavior();
  // ✅ Formik Setup

  const supaSignup = async () => {
    try {
      const { data, error } = await supabase.auth.signUp({
        email: formik.values.email,
        password: formik.values.password,
      });

      if (data) {
        dispatch(
          authActions.setUserAndSession({
            user: data.user,
            session: data.session,
          })
        );

        ToastMessage.TOAST_SHORT_BOTTOM("Welcome to Chant Tracker");

        navigation.dispatch(
          CommonActions.reset({
            index: 0,
            routes: [{ name: ScreenTypes.HOME }],
          })
        );
        console.log("Signup Success>>>", data);
      }
      if (error) {
        throw error;
      }
    } catch (e) {
      console.log("Signup Error>>>", e);
    } finally {
      formik.setSubmitting(false);
    }
  };

  const formik = useFormik({
    initialValues: { email: "", password: "", confirmPassword: "" },
    validationSchema: SignupSchema,
    onSubmit: (values) => {
      console.log("Signup values>>>", values);
      supaSignup();
    },
  });

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={behavior}>
      <ScrollView style={{ flex: 1 }} contentContainerStyle={styles.container}>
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
          {/* <TextInput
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
          )} */}

            <CustomTextInput
              label="Email"
              placeholder="Email"
              value={formik.values.email}
              onChangeText={formik.handleChange("email")}
              onBlur={formik.handleBlur("email")}
              error={formik.errors.email}
              touched={formik.touched.email}
              secureTextEntry={false}
              // borderColor="blue"
              focusedBorderColor="orange"
              // errorBorderColor="sky"


            />
            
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
    flexGrow: 1,
    // justifyContent: "center",
    // padding: 20,
    backgroundColor: "#fff",
  },
  content: {
    flex: 1,
    // backgroundColor: "red",
    padding: 20,
  },
  imageSection: {
    flex: 5,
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
    backgroundColor: Colors.yellow,
    padding: 14,
    borderRadius: 8,
    alignItems: "center",
    marginVertical: 10,
  },
  buttonDisabled: {
    opacity: 0.7,
  },
  buttonText: {
    color: Colors.black,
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
