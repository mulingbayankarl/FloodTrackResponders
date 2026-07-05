import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Image,
  SafeAreaView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [secure, setSecure] = useState(true);

  const handleLogin = () => {
    // TODO: Connect to backend
    router.replace("/(tabs)/dashboard");
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.logoContainer}>
        <Image
          source={{
            uri: "https://via.placeholder.com/120",
          }}
          style={styles.logo}
        />

        <Text style={styles.title}>FloodTrack PH</Text>
        <Text style={styles.subtitle}>Responder Portal</Text>
      </View>

      <View style={styles.form}>

        <Text style={styles.label}>Email Address</Text>

        <View style={styles.inputContainer}>
          <Ionicons
            name="mail-outline"
            size={20}
            color="#666"
          />

          <TextInput
            placeholder="Enter email"
            placeholderTextColor="#888"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            style={styles.input}
          />
        </View>

        <Text style={styles.label}>Password</Text>

        <View style={styles.inputContainer}>
          <Ionicons
            name="lock-closed-outline"
            size={20}
            color="#666"
          />

          <TextInput
            placeholder="Enter password"
            placeholderTextColor="#888"
            secureTextEntry={secure}
            value={password}
            onChangeText={setPassword}
            style={styles.input}
          />

          <TouchableOpacity
            onPress={() => setSecure(!secure)}
          >
            <Ionicons
              name={secure ? "eye-off-outline" : "eye-outline"}
              size={22}
              color="#666"
            />
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          onPress={() => router.push("/forgot-password")}
        >
          <Text style={styles.forgot}>
            Forgot Password?
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.loginButton}
          onPress={handleLogin}
        >
          <Text style={styles.loginText}>
            SIGN IN
          </Text>
        </TouchableOpacity>

        <View style={styles.footer}>
          <Text style={styles.footerText}>
            {"Don't have an account?"}
          </Text>

          <TouchableOpacity
            onPress={() => router.push("/signup")}
          >
            <Text style={styles.signup}>
              Sign Up
            </Text>
          </TouchableOpacity>
        </View>

      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#E7D4B4",
    justifyContent: "center",
    paddingHorizontal: 25,
  },

  logoContainer: {
    alignItems: "center",
    marginBottom: 45,
  },

  logo: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 15,
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#2F3E46",
  },

  subtitle: {
    fontSize: 18,
    color: "#555",
    marginTop: 5,
  },

  form: {
    width: "100%",
  },

  label: {
    fontWeight: "600",
    marginBottom: 8,
    color: "#444",
    marginTop: 10,
  },

  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 12,
    paddingHorizontal: 15,
    height: 55,
    marginBottom: 15,
    elevation: 3,
  },

  input: {
    flex: 1,
    marginLeft: 10,
    fontSize: 16,
    color: "#000",
  },

  forgot: {
    textAlign: "right",
    color: "#2B6CB0",
    marginBottom: 25,
    fontWeight: "600",
  },

  loginButton: {
    backgroundColor: "#5C4033",
    height: 55,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 14,
  },

  loginText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 17,
    letterSpacing: 1,
  },

  footer: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 25,
  },

  footerText: {
    color: "#555",
  },

  signup: {
    color: "#2B6CB0",
    fontWeight: "bold",
    marginLeft: 5,
  },
});
