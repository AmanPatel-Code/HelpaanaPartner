import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  Linking,
  ScrollView,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Ionicons from "react-native-vector-icons/Ionicons";
import { useNavigation } from "@react-navigation/native";

export default function SOSHelplineScreen() {
  const navigation = useNavigation();

  const handleCall = () => {
    // Replace with your helpline number
    Linking.openURL("tel:1800123456");
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="#000" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Call SOS Helpline</Text>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {/* Icon */}
        <Image
          source={{
            uri: "https://cdn-icons-png.flaticon.com/512/1828/1828843.png",
          }}
          style={styles.icon}
        />

        {/* Title */}
        <Text style={styles.title}>In an emergency?</Text>
        <Text style={styles.subtitle}>
          Immediately reach out to us if you experienced this
        </Text>

        {/* Emergency List */}
        <View style={styles.list}>
          <View style={styles.listItem}>
            <Ionicons name="alert-circle-outline" size={22} color="#000" />
            <Text style={styles.listText}>Serious safety risk</Text>
          </View>

          <View style={styles.listItem}>
            <Ionicons name="heart-outline" size={22} color="#000" />
            <Text style={styles.listText}>Health emergency</Text>
          </View>

          <View style={styles.listItem}>
            <Ionicons name="person-outline" size={22} color="#000" />
            <Text style={styles.listText}>Feeling unsafe with customer</Text>
          </View>

          <View style={styles.listItem}>
            <Ionicons name="bandage-outline" size={22} color="#000" />
            <Text style={styles.listText}>Accident or Major injury</Text>
          </View>
        </View>

        {/* Call Button */}
        <TouchableOpacity style={styles.callBtn} onPress={handleCall}>
          <Text style={styles.callBtnText}>Call our Safety team</Text>
        </TouchableOpacity>

        {/* Footer note */}
        <Text style={styles.footerNote}>
          For booking related help go to help center
        </Text>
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
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginLeft: 10,
  },
  content: {
    alignItems: "center",
    padding: 20,
  },
  icon: {
    width: 90,
    height: 90,
    marginVertical: 20,
  },
  title: {
    fontSize: 18,
    fontWeight: "700",
    marginTop: 10,
  },
  subtitle: {
    fontSize: 14,
    color: "#666",
    textAlign: "center",
    marginBottom: 20,
  },
  list: {
    width: "100%",
    marginBottom: 20,
  },
  listItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 8,
  },
  listText: {
    fontSize: 14,
    marginLeft: 10,
  },
  callBtn: {
    backgroundColor: "#FF4D4D",
    paddingVertical: 14,
    borderRadius: 6,
    alignItems: "center",
    width: "100%",
  },
  callBtnText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  footerNote: {
    fontSize: 12,
    color: "#666",
    marginTop: 16,
    textAlign: "center",
  },
});
