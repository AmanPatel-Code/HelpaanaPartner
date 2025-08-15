// screens/AllIssuesScreen.tsx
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

type AllIssuesNavProp = StackNavigationProp<RootStackParamList, "AllIssuesScreen">;

export default function AllIssuesScreen() {
  const navigation = useNavigation<AllIssuesNavProp>();

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="#000" />
        </TouchableOpacity>
        <Text style={styles.title}>All Issues</Text>
        <View style={{ width: 24 }} /> 
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Resolving Section */}
        <View style={styles.section}>
          <Text style={styles.statusResolving}>RESOLVING</Text>
          <TouchableOpacity style={styles.issueCard}>
            <View style={{ flex: 1 }}>
              <Text style={styles.issueTitle}>
                Unblock profile for short term inactivity
              </Text>
              <Text style={styles.issueDate}>
                Reported on Aug 14th, 9:06 am
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#000" />
          </TouchableOpacity>
        </View>

        {/* Issue History */}
        <View style={styles.section}>
          <Text style={styles.historyTitle}>Issue History</Text>

          {[
            { id: 1, title: "Getting Distant Leads", date: "Aug 13th, 7:43 pm" },
            { id: 2, title: "Getting Distant Leads", date: "Aug 13th, 7:43 pm" },
            { id: 3, title: "Getting Distant Leads", date: "Aug 13th, 7:24 pm" },
          ].map((issue) => (
            <View key={issue.id} style={{ marginBottom: 14 }}>
              <Text style={styles.statusResolved}>RESOLVED</Text>
              <TouchableOpacity style={styles.issueCard}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.issueTitle}>{issue.title}</Text>
                  <Text style={styles.issueDate}>
                    Reported on {issue.date}
                  </Text>
                </View>
                <Ionicons name="chevron-forward" size={20} color="#000" />
              </TouchableOpacity>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#fff" },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
    justifyContent: "space-between",
  },
  title: { fontSize: 18, fontWeight: "600" },
  content: { padding: 16 },
  section: { marginBottom: 20 },
  statusResolving: {
    color: "#2E8B57",
    fontSize: 12,
    fontWeight: "700",
    marginBottom: 6,
  },
  statusResolved: {
    color: "#666",
    fontSize: 12,
    fontWeight: "700",
    marginBottom: 6,
  },
  historyTitle: { fontSize: 16, fontWeight: "700", marginBottom: 8 },
  issueCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 14,
    borderRadius: 8,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 1,
  },
  issueTitle: { fontSize: 14, fontWeight: "600", marginBottom: 4 },
  issueDate: { fontSize: 12, color: "#666" },
});
