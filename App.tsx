import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View } from "react-native";
import ImagePickerExample from "./src/components/ImagePickerExample";
import { useFonts } from "expo-font";
import { FontFamily, FontProvider } from "./src/components/FontProvider";
import NavigationWrapper from "./src/Navigation/NaivgationWrapper";
import ToastManager from "toastify-react-native/components/ToastManager";
import { Provider } from "react-redux";
import { store } from "./src/redux/store";
// SplashScreen.preventAutoHideAsync();

export default function App() {
  return (
    <FontProvider>
      <Provider store={store}>
        <StatusBar style="dark" />
        <NavigationWrapper />
      </Provider>
    </FontProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
  textStyle: {
    color: "#000",
    fontSize: 24,
    fontFamily: FontFamily.UrbanistBold,
    // textAlign: 'center',
  },
});
