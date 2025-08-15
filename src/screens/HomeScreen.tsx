// src/screens/HomeScreen.tsx
import React from "react";
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";
import MaterialIcons from "react-native-vector-icons/MaterialIcons";
import { SafeAreaView } from "react-native-safe-area-context";
import { useUser } from "../context/UserContext";

interface Order {
  id: string;
  title: string;
  customer: string;
  price: string;
  status: "Pending" | "Completed" | "In Progress";
}

const orders: Order[] = [
  { id: "1", title: "Nurse", customer: "Priya Sharma", price: "₹800", status: "Pending" },
  { id: "2", title: "Attendent For parents", customer: "Raj Kumar", price: "₹1200", status: "Completed" },
  { id: "3", title: "Attendernt for Kids", customer: "Anita Singh", price: "₹600", status: "In Progress" },
];

export default function HomeScreen() {
  const { user } = useUser();

  // Dynamic Greeting based on time
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good Morning";
    if (hour < 18) return "Good Afternoon";
    return "Good Evening";
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>{getGreeting()}!</Text>
            <Text style={styles.name}>{user.name}</Text>
          </View>
          <View style={styles.iconRow}>
            <View style={styles.iconWrapper}>
              <Ionicons name="notifications-outline" size={24} color="#000" />
              <View style={[styles.badge, { backgroundColor: "green" }]}>
                <Text style={styles.badgeText}>4</Text>
              </View>
            </View>
            <View style={styles.iconWrapper}>
              <Ionicons name="notifications" size={24} color="#000" />
              <View style={[styles.badge, { backgroundColor: "red" }]}>
                <Text style={styles.badgeText}>3</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Summary Cards */}
        <View style={styles.cardRow}>
          <View style={styles.card}>
            <View style={styles.iconCircleGreen}>
              <MaterialIcons name="trending-up" size={24} color="white" />
            </View>
            <Text style={styles.cardValue}>₹0</Text>
            <Text style={styles.cardLabel}>Total Earnings</Text>
          </View>
          <View style={styles.card}>
            <View style={styles.iconCircleOrange}>
              <Ionicons name="star" size={24} color="white" />
            </View>
            <Text style={styles.cardValue}>5</Text>
            <Text style={styles.cardLabel}>Rating</Text>
          </View>
        </View>

        <View style={styles.cardRow}>
          <View style={styles.card}>
            <View style={styles.iconCircleBlue}>
              <Ionicons name="checkmark-circle" size={24} color="white" />
            </View>
            <Text style={styles.cardValue}>0</Text>
            <Text style={styles.cardLabel}>Completed Orders</Text>
          </View>
          <View style={styles.card}>
            <View style={styles.iconCircleRed}>
              <Ionicons name="time" size={24} color="white" />
            </View>
            <Text style={styles.cardValue}>0</Text>
            <Text style={styles.cardLabel}>Pending Orders</Text>
          </View>
        </View>

        {/* Recent Orders */}
        <View style={styles.ordersHeader}>
          <Text style={styles.ordersTitle}>Recent Orders</Text>
          <TouchableOpacity>
            <Text style={styles.viewAll}>View All</Text>
          </TouchableOpacity>
        </View>

        <FlatList
          data={orders}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.orderItem}>
              <View>
                <Text style={styles.orderTitle}>{item.title}</Text>
                <Text style={styles.orderCustomer}>{item.customer}</Text>
                <Text style={styles.orderPrice}>{item.price}</Text>
              </View>
              <View
                style={[
                  styles.statusBadge,
                  item.status === "Pending" && { backgroundColor: "#FFE8B2" },
                  item.status === "Completed" && { backgroundColor: "#DFFFE0" },
                  item.status === "In Progress" && { backgroundColor: "#DCEBFF" },
                ]}
              >
                <Text style={styles.statusText}>{item.status}</Text>
              </View>
            </View>
          )}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#fff" },
  container: { flex: 1, backgroundColor: "#fff", paddingHorizontal: 16 },
  header: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginTop: 10 },
  greeting: { fontSize: 16, color: "#777" },
  name: { fontSize: 18, fontWeight: "bold", color: "#000" },
  iconRow: { flexDirection: "row", gap: 12 },
  iconWrapper: { position: "relative" },
  badge: { position: "absolute", top: -5, right: -5, borderRadius: 10, paddingHorizontal: 5, paddingVertical: 1 },
  badgeText: { color: "#fff", fontSize: 10, fontWeight: "bold" },

  cardRow: { flexDirection: "row", justifyContent: "space-between", marginTop: 20 },
  card: { backgroundColor: "#fff", borderRadius: 12, padding: 16, alignItems: "center", flex: 1, marginHorizontal: 4, elevation: 2 },
  cardValue: { fontSize: 18, fontWeight: "bold", marginTop: 8 },
  cardLabel: { fontSize: 12, color: "#777", marginTop: 4 },
  iconCircleGreen: { backgroundColor: "green", padding: 8, borderRadius: 20 },
  iconCircleOrange: { backgroundColor: "orange", padding: 8, borderRadius: 20 },
  iconCircleBlue: { backgroundColor: "#007bff", padding: 8, borderRadius: 20 },
  iconCircleRed: { backgroundColor: "red", padding: 8, borderRadius: 20 },

  ordersHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginTop: 20 },
  ordersTitle: { fontSize: 16, fontWeight: "bold" },
  viewAll: { fontSize: 14, color: "green" },

  orderItem: { backgroundColor: "#fff", borderRadius: 12, padding: 16, flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginTop: 10, elevation: 1 },
  orderTitle: { fontSize: 14, fontWeight: "bold" },
  orderCustomer: { fontSize: 12, color: "#777" },
  orderPrice: { fontSize: 14, fontWeight: "bold", color: "green", marginTop: 4 },
  statusBadge: { borderRadius: 12, paddingHorizontal: 10, paddingVertical: 4 },
  statusText: { fontSize: 12, fontWeight: "500" },
});
