import { createStackNavigator } from "@react-navigation/stack";
import Home from "../Screens/Home";
import Login from "../Screens/Login";
import Signup from "../Screens/Signup";
import { ScreenTypes } from "../adapter/ScreenNames";

const Stack = createStackNavigator();

const StackNavigation = () => {
  return (
    <Stack.Navigator
        initialRouteName={ScreenTypes.SIGNUP}
        screenOptions={{
          headerShown: false,
          animation:"slide_from_right"
        }}
    >
      <Stack.Screen name={ScreenTypes.HOME} component={Home} />
      <Stack.Screen name={ScreenTypes.LOGIN} component={Login} />
      <Stack.Screen name={ScreenTypes.SIGNUP} component={Signup} />
    </Stack.Navigator>
  );
};

export default StackNavigation;
