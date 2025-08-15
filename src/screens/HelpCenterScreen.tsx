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

type HelpCenterNavigationProp = StackNavigationProp<
  RootStackParamList,
  "HelpCenterScreen"
>;

export default function HelpCenterScreen() {
  const navigation = useNavigation<HelpCenterNavigationProp>();

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="#000" />
        </TouchableOpacity>

        <Text style={styles.title}>How can we help you?</Text>

        <TouchableOpacity
          style={styles.emergencyBtn}
          onPress={() => navigation.navigate("SOSHelplineScreen")} // ✅ Works now
        >
          <Text style={styles.emergencyText}>Emergency</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Recent Issues */}
        <Text style={styles.sectionTitle}>Recent Issues</Text>
        <Text style={styles.statusText}>RESOLVED</Text>
        <TouchableOpacity style={styles.issueRow}>
          <Text style={styles.issueTitle}>Getting Distant Leads</Text>
          <Ionicons name="chevron-forward" size={20} color="#000" />
        </TouchableOpacity>
        <Text style={styles.issueDate}>Reported on Aug 13th, 7:43 pm</Text>

        <TouchableOpacity
          style={styles.viewAllBtn}
              onPress={() => navigation.navigate("AllIssuesScreen")}
            >
                <Text style={styles.viewAllText}>View all issues</Text>
            <Ionicons name="arrow-forward" size={16} color="#000" />
        </TouchableOpacity>
        {/* All Issues */}
        <Text style={styles.sectionTitle}>All issues</Text>
        <TouchableOpacity
        style={styles.issueCard}
        onPress={() => navigation.navigate("ProfileIssuesScreen")}
        >
        <Ionicons name="person-circle-outline" size={28} color="#4285F4" />
        <View style={{ marginLeft: 8 }}>
            <Text style={styles.cardTitle}>Profile</Text>
            <Text style={styles.cardSubtitle}>Rating, leads</Text>
        </View>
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
  title: { flex: 1, fontSize: 18, fontWeight: "600", textAlign: "center" },
  emergencyBtn: {
    backgroundColor: "#FF4D4D",
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 6,
  },
  emergencyText: { color: "#fff", fontSize: 14, fontWeight: "500" },
  content: { padding: 16 },
  sectionTitle: { fontSize: 16, fontWeight: "700", marginTop: 12, marginBottom: 6 },
  statusText: { fontSize: 12, fontWeight: "600", color: "#888", marginBottom: 4 },
  issueRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 6,
  },
  issueTitle: { fontSize: 14, fontWeight: "500" },
  issueDate: { fontSize: 12, color: "#666", marginBottom: 10 },
  viewAllBtn: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f6f6f6",
    padding: 10,
    borderRadius: 6,
    marginBottom: 16,
  },
  viewAllText: { fontSize: 14, fontWeight: "500", marginRight: 4 },
  issueCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 14,
    borderRadius: 8,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 2,
  },
  cardTitle: { fontSize: 14, fontWeight: "600" },
  cardSubtitle: { fontSize: 12, color: "#888" },
});
