// screens/SelectPaymentMethodScreen.tsx
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { StackNavigationProp } from '@react-navigation/stack';
import { RouteProp } from '@react-navigation/native';
import { RootStackParamList } from '../../App';

type SelectPaymentMethodNavProp = StackNavigationProp<
  RootStackParamList,
  'SelectPaymentMethodScreen'
>;
type SelectPaymentMethodRouteProp = RouteProp<
  RootStackParamList,
  'SelectPaymentMethodScreen'
>;

type Props = {
  navigation: SelectPaymentMethodNavProp;
  route: SelectPaymentMethodRouteProp;
};

const paymentOptions = [
  { id: '1', label: 'UPI', icon: 'account-balance-wallet' },
  { id: '2', label: 'Add New UPI', icon: 'add' },
  { id: '3', label: 'Add New Card', icon: 'credit-card' },
  { id: '4', label: 'Net Banking', icon: 'language' },
];

const SelectPaymentMethodScreen: React.FC<Props> = ({ navigation }) => {
  const handleSelect = (method: string) => {
    console.log('Selected:', method);
    // Navigate to the next step (like payment processing screen)
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Icon name="arrow-back" size={24} color="#000" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Select Payment Method</Text>
      </View>

      {/* Payment Methods */}
      <FlatList
        data={paymentOptions}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.option}
            onPress={() => handleSelect(item.label)}
          >
            <View style={styles.optionLeft}>
              <Icon name={item.icon} size={24} color="#7B4DFF" />
              <Text style={styles.optionText}>{item.label}</Text>
            </View>
            <Icon name="chevron-right" size={24} color="#888" />
          </TouchableOpacity>
        )}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#fff' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginLeft: 15,
  },
  option: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 15,
  },
  optionLeft: { flexDirection: 'row', alignItems: 'center' },
  optionText: { fontSize: 16, marginLeft: 15 },
  separator: {
    height: 1,
    backgroundColor: '#eee',
    marginHorizontal: 15,
  },
});

export default SelectPaymentMethodScreen;
