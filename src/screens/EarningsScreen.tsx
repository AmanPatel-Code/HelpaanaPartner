import React from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';

interface Earning {
  id: string;
  date: string;
  amount: number;
}

const sampleEarnings: Earning[] = [
  { id: '1', date: '2025-08-01', amount: 500 },
  { id: '2', date: '2025-08-02', amount: 750 },
  { id: '3', date: '2025-08-03', amount: 300 },
];

export default function EarningsScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>My Earnings</Text>
      <FlatList
        data={sampleEarnings}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.date}>{item.date}</Text>
            <Text style={styles.amount}>₹ {item.amount}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#fff' },
  header: { fontSize: 22, fontWeight: 'bold', marginBottom: 12 },
  card: {
    backgroundColor: '#f8f8f8',
    padding: 14,
    marginBottom: 10,
    borderRadius: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  date: { fontSize: 16 },
  amount: { fontSize: 16, fontWeight: 'bold', color: '#4CAF50' },
});
