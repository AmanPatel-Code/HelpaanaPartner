import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Ionicons from "react-native-vector-icons/Ionicons";
import { useNavigation } from "@react-navigation/native";
import { StackNavigationProp } from "@react-navigation/stack";
import { RootStackParamList } from "../../App"; // adjust path

type ProfileIssuesNavProp = StackNavigationProp<
  RootStackParamList,
  "ProfileIssuesScreen"
>;

export default function ProfileIssuesScreen() {
  const navigation = useNavigation<ProfileIssuesNavProp>();

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="#000" />
        </TouchableOpacity>
        <Text style={styles.title}>Profile</Text>
        <View style={{ width: 24 }} /> {/* Spacer to center title */}
      </View>

      {/* Content */}
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <TouchableOpacity style={styles.issueRow}>
          <Text style={styles.issueText}>
            Profile blocked as no jobs delivered in last 10 days
          </Text>
          <Ionicons name="chevron-forward" size={20} color="#000" />
        </TouchableOpacity>

        <View style={styles.divider} />

        <TouchableOpacity style={styles.issueRow}>
          <Text style={styles.issueText}>
            When will my profile get approved?
          </Text>
          <Ionicons name="chevron-forward" size={20} color="#000" />
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#fff" },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  title: { fontSize: 18, fontWeight: "600" },
  content: { paddingHorizontal: 16, paddingTop: 8 },
  issueRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 14,
  },
  issueText: { fontSize: 14, color: "#000", flex: 1, marginRight: 8 },
  divider: {
    height: 1,
    backgroundColor: "#f0f0f0",
  },
});
