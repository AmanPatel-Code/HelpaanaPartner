// screens/FinancialDetailsScreen.tsx
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StackNavigationProp } from '@react-navigation/stack';
import { RouteProp } from '@react-navigation/native';
import { RootStackParamList } from '../../App';

type FinancialDetailsScreenNavigationProp = StackNavigationProp<
  RootStackParamList,
  'FinancialDetailsScreen'
>;
type FinancialDetailsScreenRouteProp = RouteProp<
  RootStackParamList,
  'FinancialDetailsScreen'
>;

type Props = {
  navigation: FinancialDetailsScreenNavigationProp;
  route: FinancialDetailsScreenRouteProp;
};

const FinancialDetailsScreen: React.FC<Props> = ({ navigation }) => {
  return (
    <SafeAreaView style={styles.safeArea}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Icon name="arrow-back" size={24} color="#000" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Financial details</Text>
      </View>

      <ScrollView contentContainerStyle={styles.container}>
        {/* GST Details */}
        <View style={styles.row}>
          <Text style={styles.sectionLabel}>GST details</Text>
          <TouchableOpacity>
            <Text style={styles.addText}>Add +</Text>
          </TouchableOpacity>
        </View>

        {/* PAN Card Details */}
        <View style={styles.row}>
          <Text style={styles.sectionLabel}>PAN card details</Text>
          <TouchableOpacity>
            <Text style={styles.addText}>Add +</Text>
          </TouchableOpacity>
        </View>

        {/* Bank Account Details */}
        <View style={styles.row}>
          <Text style={styles.sectionLabel}>Bank account details</Text>
          <TouchableOpacity>
            <Text style={styles.addText}>Add +</Text>
          </TouchableOpacity>
        </View>

        {/* Payment Options */}
        <View style={styles.row}>
          <Text style={styles.sectionLabel}>Payment options</Text>
          <TouchableOpacity>
            <Text style={styles.editText}>Edit ✎</Text>
          </TouchableOpacity>
        </View>

        {/* Personal Details */}
        <Text style={styles.subHeading}>Personal Details</Text>
        {renderDetailItem('Date of Birth', '-')}
        {renderDetailItem('Aadhar Number', '-')}
        {renderDetailItem('Email', '-')}
        {renderDetailItem('Name', '-')}
        {renderDetailItem('Phone Number', '+91 7985278325')}
        {renderDetailItem("Father's name", '-')}
        {renderDetailItem('Gender', '-')}

        {/* Address Details */}
        <Text style={styles.subHeading}>Address Details</Text>
        {renderDetailItem('Address Line 1', '-')}
        {renderDetailItem('Address Line 2', '-')}
        {renderDetailItem('City', '-')}
        {renderDetailItem('Pincode', '-')}
      </ScrollView>
    </SafeAreaView>
  );
};

const renderDetailItem = (label: string, value: string) => (
  <View style={styles.detailRow} key={label}>
    <Text style={styles.detailLabel}>{label}</Text>
    <Text style={styles.detailValue}>{value}</Text>
  </View>
);

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#fff' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    borderBottomWidth: 0.5,
    borderBottomColor: '#ddd',
  },
  headerTitle: { fontSize: 20, fontWeight: '700', marginLeft: 10 },
  container: {
    paddingVertical: 10,
    paddingHorizontal: 15,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 15,
    borderBottomWidth: 0.5,
    borderBottomColor: '#eee',
  },
  sectionLabel: { fontSize: 16, fontWeight: '600' },
  addText: { fontSize: 14, color: '#7B3AED', fontWeight: '600' },
  editText: { fontSize: 14, color: '#7B3AED', fontWeight: '600' },
  subHeading: {
    fontSize: 16,
    fontWeight: '700',
    marginTop: 20,
    marginBottom: 10,
  },
  detailRow: {
    marginBottom: 10,
  },
  detailLabel: { fontSize: 14, fontWeight: '600', marginBottom: 2 },
  detailValue: { fontSize: 14, color: '#000' },
});

export default FinancialDetailsScreen;
