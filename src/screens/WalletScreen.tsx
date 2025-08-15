// screens/EarningsScreen.tsx
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { SafeAreaView } from "react-native-safe-area-context";

export default function EarningsScreen() {
  const transactions = [
    { id: 1, title: 'Home Cleaning', date: '2024-01-15', amount: 800, status: 'Credited' },
    { id: 2, title: 'Plumbing', date: '2024-01-14', amount: 1200, status: 'Credited' },
    { id: 3, title: 'AC Repair', date: '2024-01-12', amount: 1500, status: 'Credited' },
  ];

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <ScrollView
        style={styles.container}
        contentContainerStyle={{ paddingBottom: 40 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Earnings</Text>
          <TouchableOpacity style={styles.withdrawBtn}>
            <Ionicons name="arrow-up-outline" size={16} color="#fff" />
            <Text style={styles.withdrawText}>Withdraw</Text>
          </TouchableOpacity>
        </View>

        {/* Summary Cards */}
        <View style={styles.summaryRow}>
          <View style={styles.card}>
            <Text style={styles.cardValue}>₹0</Text>
            <Text style={styles.cardOrders}>0orders</Text>
            <Text style={styles.cardLabel}>Today</Text>
          </View>
          <View style={styles.card}>
            <Text style={styles.cardValue}>₹0</Text>
            <Text style={styles.cardOrders}>0 orders</Text>
            <Text style={styles.cardLabel}>This Week</Text>
          </View>
        </View>

        <View style={styles.summaryRow}>
          <View style={[styles.card, styles.activeCard]}>
            <Text style={[styles.cardValue, styles.activeText]}>₹0</Text>
            <Text style={[styles.cardOrders, styles.activeText]}>0 orders</Text>
            <Text style={[styles.cardLabel, styles.activeText]}>This Month</Text>
          </View>
          <View style={styles.card}>
            <Text style={styles.cardValue}>₹0</Text>
            <Text style={styles.cardOrders}>0 orders</Text>
            <Text style={styles.cardLabel}>Total</Text>
          </View>
        </View>

        {/* Earnings Trend */}
        <View style={styles.trendCard}>
          <Ionicons name="trending-up-outline" size={32} color="#4CAF50" />
          <Text style={styles.trendText}>Earnings chart visualization</Text>
        </View>

        {/* Recent Transactions */}
        <View style={styles.transactionsHeader}>
          <Text style={styles.sectionTitle}>Recent Transactions</Text>
          <TouchableOpacity>
            <Text style={styles.viewAll}>View All</Text>
          </TouchableOpacity>
        </View>

        {transactions.map(tx => (
          <View key={tx.id} style={styles.transactionItem}>
            <View>
              <Text style={styles.transactionTitle}>{tx.title}</Text>
              <Text style={styles.transactionDate}>{tx.date}</Text>
            </View>
            <View style={styles.transactionRight}>
              <Text style={styles.transactionAmount}>₹{tx.amount}</Text>
              <Text style={styles.transactionStatus}>{tx.status}</Text>
            </View>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#fff',
  },
  container: { flex: 1, backgroundColor: '#fff', padding: 16 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  headerTitle: { fontSize: 22, fontWeight: 'bold' },
  withdrawBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#4CAF50',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
  },
  withdrawText: { color: '#fff', marginLeft: 4, fontWeight: 'bold' },

  summaryRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 },
  card: {
    flex: 1,
    backgroundColor: '#f8f8f8',
    padding: 16,
    borderRadius: 12,
    marginHorizontal: 4,
    alignItems: 'center',
  },
  cardValue: { fontSize: 18, fontWeight: 'bold' },
  cardOrders: { color: 'gray', marginBottom: 4 },
  cardLabel: { fontSize: 14, fontWeight: '500', color: 'gray' },

  activeCard: { backgroundColor: '#E6F7EC', borderWidth: 1, borderColor: '#4CAF50' },
  activeText: { color: '#4CAF50' },

  trendCard: {
    backgroundColor: '#f8f8f8',
    borderRadius: 12,
    padding: 24,
    alignItems: 'center',
    marginBottom: 20,
  },
  trendText: { marginTop: 8, color: 'gray' },

  transactionsHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold' },
  viewAll: { color: '#4CAF50', fontWeight: '600' },

  transactionItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  transactionTitle: { fontSize: 16, fontWeight: '500' },
  transactionDate: { color: 'gray', fontSize: 12 },
  transactionRight: { alignItems: 'flex-end' },
  transactionAmount: { fontSize: 16, fontWeight: 'bold', color: '#4CAF50' },
  transactionStatus: { color: '#4CAF50', fontSize: 12 },
});
