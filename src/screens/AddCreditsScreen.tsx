// screens/AddCreditsScreen.tsx
import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StackNavigationProp } from '@react-navigation/stack';
import { useNavigation } from '@react-navigation/native';
import type { RootStackParamList } from "../../App";// adjust path if needed

type AddCreditsScreenNavigationProp = StackNavigationProp<RootStackParamList, 'AddCreditsScreen'>;

export default function AddCreditsScreen() {
  const navigation = useNavigation<AddCreditsScreenNavigationProp>();
  const [credits, setCredits] = useState(50);
  const pricePerCredit = 10;

  const quickSelect = [20, 50, 100, 250];

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <View style={styles.container}>
        <Text style={styles.heading}>Add credits</Text>

        {/* Number of Credits */}
        <TextInput
          style={styles.input}
          keyboardType="numeric"
          value={String(credits)}
          onChangeText={(value) => setCredits(Number(value) || 0)}
          placeholder="Enter number of credits"
        />

        {/* Quick Select */}
        <Text style={styles.label}>Quick select:</Text>
        <View style={styles.quickRow}>
          {quickSelect.map((num) => (
            <TouchableOpacity
              key={num}
              style={[
                styles.quickButton,
                credits === num && styles.quickButtonSelected,
              ]}
              onPress={() => setCredits(num)}
            >
              <Text
                style={[
                  styles.quickText,
                  credits === num && styles.quickTextSelected,
                ]}
              >
                {num}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Amount */}
        <View style={styles.amountRow}>
          <Text style={styles.label}>Amount to pay</Text>
          <Text style={styles.amount}>₹{credits * pricePerCredit}</Text>
        </View>

        {/* Payment Method */}
        <Text style={styles.label}>Select payment method</Text>
        <TouchableOpacity style={styles.paymentMethod}>
          <Text style={styles.radio}>⬤</Text>
          <Text style={styles.paymentText}>Pay online</Text>
        </TouchableOpacity>
      </View>

      {/* Bottom Button */}
      <SafeAreaView edges={['bottom']} style={styles.bottomBar}>
        <Text style={styles.bottomAmount}>₹{credits * pricePerCredit}</Text>
        <TouchableOpacity
          style={styles.payButton}
          onPress={() => navigation.navigate('SelectPaymentMethodScreen')}
        >
          <Text style={styles.payText}>Agree & pay</Text>
        </TouchableOpacity>
      </SafeAreaView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#fff' },
  container: { flex: 1, padding: 20, backgroundColor: '#fff' },
  heading: { fontSize: 22, fontWeight: '600', marginBottom: 20 },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    marginBottom: 10,
  },
  label: { fontSize: 16, fontWeight: '500', marginVertical: 10 },
  quickRow: { flexDirection: 'row', gap: 10 },
  quickButton: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
  },
  quickButtonSelected: {
    backgroundColor: '#E0E0E0',
    borderColor: '#000',
  },
  quickText: { fontSize: 16 },
  quickTextSelected: { fontWeight: '700' },
  amountRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 15,
  },
  amount: { fontSize: 16, fontWeight: 'bold' },
  paymentMethod: { flexDirection: 'row', alignItems: 'center', marginTop: 10 },
  radio: { fontSize: 16, marginRight: 8 },
  paymentText: { fontSize: 16 },
  bottomBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 15,
    borderTopWidth: 1,
    borderColor: '#ddd',
    backgroundColor: '#fff',
  },
  bottomAmount: { fontSize: 18, fontWeight: 'bold' },
  payButton: {
    backgroundColor: '#7B4DFF',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
  },
  payText: { color: '#fff', fontSize: 16, fontWeight: '600' },
});
