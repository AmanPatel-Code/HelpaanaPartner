import React, { useState } from "react";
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

export default function LoansScreen() {
  const navigation = useNavigation();
  const [openFAQ, setOpenFAQ] = useState<string | null>(null);

  const toggleFAQ = (id: string) => {
    setOpenFAQ(openFAQ === id ? null : id);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="#000" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Loans</Text>
        <View style={{ width: 24 }} /> {/* for spacing balance */}
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Info Box */}
        <View style={styles.infoBox}>
          <Ionicons name="information-circle-outline" size={18} color="#000" />
          <Text style={styles.infoText}>
            New loan applications may take up to 10-15 days for disbursals
          </Text>
        </View>

        {/* FAQ Section */}
        <Text style={styles.sectionTitle}>FAQs</Text>

        {/* FAQ 1 */}
        <TouchableOpacity
          style={styles.faqItem}
          onPress={() => toggleFAQ("faq1")}
        >
          <Text style={styles.faqQuestion}>What is a loan?</Text>
          <Ionicons
            name={openFAQ === "faq1" ? "chevron-up" : "chevron-down"}
            size={20}
            color="#000"
          />
        </TouchableOpacity>
        {openFAQ === "faq1" && (
          <Text style={styles.faqAnswer}>
            A loan is a sum of money that you can borrow through UC from a
            third-party lender to support your needs, such as daily expenses,
            sending money home, medical emergencies, and more. The loan comes
            with a small interest fee.
          </Text>
        )}

        {/* FAQ 2 */}
        <TouchableOpacity
          style={styles.faqItem}
          onPress={() => toggleFAQ("faq2")}
        >
          <Text style={styles.faqQuestion}>How can I get bigger loans?</Text>
          <Ionicons
            name={openFAQ === "faq2" ? "chevron-up" : "chevron-down"}
            size={20}
            color="#000"
          />
        </TouchableOpacity>
        {openFAQ === "faq2" && (
          <Text style={styles.faqAnswer}>
            Your eligibility for bigger loans depends on your repayment history
            and account activity.
          </Text>
        )}

        {/* FAQ 3 */}
        <TouchableOpacity
          style={styles.faqItem}
          onPress={() => toggleFAQ("faq3")}
        >
          <Text style={styles.faqQuestion}>How do I pay back my loan?</Text>
          <Ionicons
            name={openFAQ === "faq3" ? "chevron-up" : "chevron-down"}
            size={20}
            color="#000"
          />
        </TouchableOpacity>
        {openFAQ === "faq3" && (
          <Text style={styles.faqAnswer}>
            You can repay your loan directly through the app using your linked
            payment methods.
          </Text>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#fff",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
    justifyContent: "space-between",
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "600",
  },
  content: {
    padding: 16,
  },
  infoBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#ffe6e6",
    padding: 12,
    borderRadius: 8,
    marginBottom: 20,
  },
  infoText: {
    marginLeft: 8,
    fontSize: 14,
    color: "#000",
    flex: 1,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "700",
    marginBottom: 12,
  },
  faqItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  faqQuestion: {
    fontSize: 14,
    fontWeight: "500",
    color: "#000",
    flex: 1,
  },
  faqAnswer: {
    fontSize: 13,
    color: "#555",
    paddingVertical: 10,
  },
});
