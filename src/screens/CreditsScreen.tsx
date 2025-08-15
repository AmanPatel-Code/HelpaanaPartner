// screens/CreditsScreen.tsx
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { StackNavigationProp } from '@react-navigation/stack';
import { RouteProp } from '@react-navigation/native';
import { RootStackParamList } from '../../App';

type CreditsNavigationProp = StackNavigationProp<RootStackParamList, 'CreditsScreen'>;
type CreditsRouteProp = RouteProp<RootStackParamList, 'CreditsScreen'>;

type Props = {
  navigation: CreditsNavigationProp;
  route: CreditsRouteProp;
};

const tabs = ['All', 'Recharges', 'Expenses', 'Penalties'];

const CreditsScreen: React.FC<Props> = ({ navigation }) => {
  const [activeTab, setActiveTab] = useState('All');

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Icon name="arrow-back" size={24} color="#000" />
        </TouchableOpacity>
      </View>

      <ScrollView>
        {/* Top Illustration */}
        <Image
          source={require('../assets/credits-image.jpg')} // Replace with your asset
          style={styles.topImage}
          resizeMode="cover"
        />

        {/* Balance Section */}
        <View style={styles.balanceSection}>
          <View>
            <Text style={styles.balanceValue}>0</Text>
            <Text style={styles.balanceLabel}>Credit balance</Text>
          </View>
          <TouchableOpacity
        style={styles.addButton}
        onPress={() => navigation.navigate('AddCreditsScreen')}
            >
         <Text style={styles.addButton}>Add</Text>
         </TouchableOpacity>
        </View>

        {/* Tabs */}
        <View style={styles.tabs}>
          {tabs.map((tab) => (
            <TouchableOpacity
              key={tab}
              style={styles.tabItem}
              onPress={() => setActiveTab(tab)}
            >
              <Text
                style={[
                  styles.tabText,
                  activeTab === tab && styles.activeTabText,
                ]}
              >
                {tab}
              </Text>
              {activeTab === tab && <View style={styles.activeTabLine} />}
            </TouchableOpacity>
          ))}
        </View>

        {/* Tab Content */}
        <View style={styles.content}>
          <Text>No {activeTab.toLowerCase()} records found.</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#fff' },
  header: {
    padding: 15,
  },
  topImage: { width: '100%', height: 150 },
  balanceSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
  },
  balanceValue: { fontSize: 28, fontWeight: 'bold' },
  balanceLabel: { fontSize: 14, color: '#777' },
  addButton: {
    backgroundColor: '#7B4DFF',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 8,
  },
  addButtonText: { color: '#fff', fontWeight: 'bold' },
  tabs: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    paddingHorizontal: 10,
  },
  tabItem: { flex: 1, alignItems: 'center', paddingVertical: 10 },
  tabText: { fontSize: 14, color: '#555' },
  activeTabText: { color: '#000', fontWeight: 'bold' },
  activeTabLine: {
    marginTop: 5,
    height: 2,
    width: '100%',
    backgroundColor: '#000',
  },
  content: {
    padding: 20,
    alignItems: 'center',
  },
});

export default CreditsScreen;
