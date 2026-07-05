import "react-native-gesture-handler";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { ResponderThemeProvider } from "@/constants/responder-theme";

export default function RootLayout() {
  return (
    <ResponderThemeProvider>
      <StatusBar style="dark" />

      <Stack
        screenOptions={{
          headerShown: false,
          animation: "slide_from_right",
          contentStyle: {
            backgroundColor: "#E7D4B4",
          },
        }}
      >
        {/* Authentication */}
        <Stack.Screen name="index" />
        <Stack.Screen name="login" />
        <Stack.Screen name="signup" />
        <Stack.Screen name="forgot-password" />

        {/* Drawer Navigation */}
        <Stack.Screen name="(tabs)" />

        {/* Modal Screens */}
        <Stack.Screen
          name="modal"
          options={{
            presentation: "modal",
          }}
        />
      </Stack>
    </ResponderThemeProvider>
  );
}
