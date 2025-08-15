import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type Service = {
  id: string;
  title: string;
  customer: string;
  description: string;
  location: string;
  distance: string;
  time: string;
  price: string;
  status: "Pending" | "In Progress" | "Completed";
};

export default function CartScreen() {
  const [services, setServices] = useState<Service[]>([
    {
      id: "1",
      title: "Home Cleaning",
      customer: "Priya Sharma",
      description: "Deep cleaning of 2BHK apartment",
      location: "Sector 18, Noida",
      distance: "2.5 km",
      time: "2:00 PM - 4:00 PM",
      price: "₹800",
      status: "Pending",
    },
    {
      id: "2",
      title: "Plumbing",
      customer: "Raj Kumar",
      description: "Kitchen sink repair and pipe fixing",
      location: "DLF Phase 2, Gurgaon",
      distance: "5.2 km",
      time: "10:00 AM - 12:00 PM",
      price: "₹1200",
      status: "In Progress",
    },
    {
      id: "3",
      title: "Electrician",
      customer: "Anita Singh",
      description: "Fan installation and wiring check",
      location: "Connaught Place, Delhi",
      distance: "8.1 km",
      time: "4:00 PM - 6:00 PM",
      price: "₹1500",
      status: "Completed",
    },
  ]);

  const handleAccept = (id: string) => {
    setServices((prev) =>
      prev.map((s) => (s.id === id ? { ...s, status: "In Progress" } : s))
    );
  };

  const handleReject = (id: string) => {
    setServices((prev) => prev.filter((s) => s.id !== id));
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {services.map((service) => (
          <View key={service.id} style={styles.card}>
            <View style={styles.cardHeader}>
              <Text style={styles.title}>{service.title}</Text>
              <Text
                style={[
                  styles.status,
                  service.status === "Pending" && styles.pending,
                  service.status === "In Progress" && styles.inProgress,
                  service.status === "Completed" && styles.completed,
                ]}
              >
                {service.status}
              </Text>
            </View>

            <Text style={styles.customer}>{service.customer}</Text>
            <Text style={styles.description}>{service.description}</Text>

            <Text style={styles.info}>
              📍 {service.location} ({service.distance})
            </Text>
            <Text style={styles.info}>⏰ {service.time}</Text>
            <Text style={styles.info}>💰 {service.price}</Text>

            {service.status === "Pending" && (
              <View style={styles.buttonRow}>
                <TouchableOpacity
                  style={[styles.button, styles.rejectBtn]}
                  onPress={() => handleReject(service.id)}
                >
                  <Text style={styles.rejectText}>Reject</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.button, styles.acceptBtn]}
                  onPress={() => handleAccept(service.id)}
                >
                  <Text style={styles.acceptText}>Accept</Text>
                </TouchableOpacity>
              </View>
            )}

            {service.status === "In Progress" && (
              <TouchableOpacity style={[styles.button, styles.contactBtn]}>
                <Text style={styles.contactText}>Contact Customer</Text>
              </TouchableOpacity>
            )}
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#fff",
  },
  scrollContent: {
    padding: 16,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 6,
  },
  title: {
    fontSize: 16,
    fontWeight: "700",
  },
  status: {
    fontSize: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    overflow: "hidden",
    fontWeight: "600",
    color: "#fff",
  },
  pending: {
    backgroundColor: "#FECF33",
  },
  inProgress: {
    backgroundColor: "#4DA6FF",
  },
  completed: {
    backgroundColor: "#28A745",
  },
  customer: {
    fontWeight: "600",
    marginBottom: 4,
  },
  description: {
    color: "#555",
    marginBottom: 8,
  },
  info: {
    fontSize: 13,
    marginBottom: 4,
  },
  buttonRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 12,
  },
  button: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: "center",
  },
  rejectBtn: {
    borderWidth: 1,
    borderColor: "#FF4D4F",
    marginRight: 8,
  },
  acceptBtn: {
    backgroundColor: "#28A745",
  },
  contactBtn: {
    backgroundColor: "#007BFF",
    marginTop: 12,
  },
  rejectText: {
    color: "#FF4D4F",
    fontWeight: "600",
  },
  acceptText: {
    color: "#fff",
    fontWeight: "600",
  },
  contactText: {
    color: "#fff",
    fontWeight: "600",
  },
});
