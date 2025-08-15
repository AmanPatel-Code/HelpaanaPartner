// screens/MyHubScreen.tsx
import React from 'react';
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

type MyHubNavigationProp = StackNavigationProp<RootStackParamList, 'MyHubScreen'>;
type MyHubRouteProp = RouteProp<RootStackParamList, 'MyHubScreen'>;

type Props = {
  navigation: MyHubNavigationProp;
  route: MyHubRouteProp;
};

const MyHubScreen: React.FC<Props> = ({ navigation }) => {
  return (
    <SafeAreaView style={styles.safeArea}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Icon name="arrow-back" size={24} color="#000" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>My hub</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Empty Hub Illustration */}
        <View style={styles.emptySection}>
          <Image
            source={require('../assets/no-hub.png')} // <-- Replace with your image asset
            style={styles.image}
            resizeMode="contain"
          />
          <Text style={styles.title}>No hub tagged.</Text>
          <Text style={styles.description}>
            Please ask your CM to assign you a hub to start receiving jobs for
            this category.
          </Text>
        </View>

        {/* Need Help Section */}
        <View style={styles.helpSection}>
          <Text style={styles.helpTitle}>Need help?</Text>

          <TouchableOpacity style={styles.helpItem}>
            <Text style={styles.helpText}>What is a Hub?</Text>
            <Icon name="chevron-right" size={20} color="#000" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.helpItem}>
            <Text style={styles.helpText}>
              Getting rebooking leads outside hub
            </Text>
            <Icon name="chevron-right" size={20} color="#000" />
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#fff' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginLeft: 10,
  },
  scrollContent: { flexGrow: 1, paddingHorizontal: 20 },
  emptySection: { alignItems: 'center', marginTop: 40 },
  image: { width: 80, height: 80, marginBottom: 15 },
  title: { fontSize: 18, fontWeight: 'bold', marginBottom: 8 },
  description: {
    fontSize: 14,
    color: '#555',
    textAlign: 'center',
    lineHeight: 20,
  },
  helpSection: {
    marginTop: 30,
    borderTopWidth: 1,
    borderTopColor: '#eee',
    paddingTop: 15,
  },
  helpTitle: { fontSize: 16, fontWeight: 'bold', marginBottom: 10 },
  helpItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  helpText: { fontSize: 14, color: '#000', flex: 1 },
});

export default MyHubScreen;
