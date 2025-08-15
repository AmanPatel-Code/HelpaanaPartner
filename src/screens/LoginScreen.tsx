import React, { useState } from "react";
import { View, Text, StyleSheet, TextInput, TouchableOpacity, Alert } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import type { RootStackParamList } from "../../App";
import Ionicons from "react-native-vector-icons/Ionicons";
// import { sendOtp } from "./api/api";

type NavProp = NativeStackNavigationProp<RootStackParamList, "Login">;

export default function LoginScreen() {
  const navigation = useNavigation<NavProp>();
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);

  const handleContinue = async () => {
    if (phone.length < 10) return;

    setLoading(true);
    try {
      // Call backend API to send OTP
      // const result = await sendOtp(phone);
      // console.log("OTP sent:", result);

      // Navigate to OTP screen if successful
      navigation.navigate("Otp", { phone });
    } catch (error) {
      console.log("Error sending OTP:", error);
      Alert.alert("Error", "Failed to send OTP. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {/* Icon */}
        <Ionicons name="call-outline" size={40} color="#2D6CDF" style={{ marginBottom: 20 }} />

        {/* Heading */}
        <Text style={styles.title}>Enter your phone number</Text>
        <Text style={styles.subtitle}>
          We'll send you a text with a verification code. Standard tariff may apply.
        </Text>

        {/* Phone input */}
        <View style={styles.phoneRow}>
          <Text style={styles.countryCode}>+91</Text>
          <TextInput
            style={styles.input}
            keyboardType="number-pad"
            placeholder="Phone number"
            value={phone}
            onChangeText={setPhone}
          />
        </View>

        {/* Terms */}
        <Text style={styles.terms}>
          By continuing, you agree to our{" "}
          <Text style={styles.link}>T&C</Text> and <Text style={styles.link}>Privacy</Text> policy
        </Text>

        {/* Continue button */}
        <TouchableOpacity
          style={[
            styles.button,
            (phone.length < 10 || loading) && { backgroundColor: "#ccc" },
          ]}
          disabled={phone.length < 10 || loading}
          onPress={handleContinue}
        >
          <Text style={styles.buttonText}>{loading ? "Sending..." : "Continue"}</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#fff",
  },
  container: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 20,
    fontWeight: "600",
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 14,
    color: "#555",
    marginBottom: 20,
  },
  phoneRow: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    paddingHorizontal: 12,
    marginBottom: 20,
  },
  countryCode: {
    fontSize: 16,
    marginRight: 8,
  },
  input: {
    flex: 1,
    height: 44,
    fontSize: 16,
  },
  terms: {
    fontSize: 12,
    color: "#777",
    marginTop: "auto",
    textAlign: "center",
    marginBottom: 10,
  },
  link: {
    color: "#2D6CDF",
  },
  button: {
    backgroundColor: "#2D6CDF",
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});
