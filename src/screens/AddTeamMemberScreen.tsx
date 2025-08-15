// screens/AddTeamMemberScreen.tsx
import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { StackNavigationProp } from '@react-navigation/stack';
import { RouteProp } from '@react-navigation/native';
import { RootStackParamList } from '../../App';

type AddTeamMemberNavigationProp = StackNavigationProp<RootStackParamList, 'AddTeamMemberScreen'>;
type AddTeamMemberRouteProp = RouteProp<RootStackParamList, 'AddTeamMemberScreen'>;

type Props = {
  navigation: AddTeamMemberNavigationProp;
  route: AddTeamMemberRouteProp;
};

const AddTeamMemberScreen: React.FC<Props> = ({ navigation }) => {
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [type] = useState('helper'); // fixed as in screenshot

  const handleSendRequest = async () => {
    if (!phone || !email) {
      Alert.alert('Error', 'Please fill in all fields.');
      return;
    }

    try {
      // Replace with your API endpoint
      const res = await fetch('https://your-api.com/team/add', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone, email, type }),
      });

      if (!res.ok) throw new Error('Failed to send request');
      Alert.alert('Success', 'Team member request sent!');
      navigation.goBack();
    } catch (error) {
      Alert.alert('Error', (error as Error).message);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Icon name="arrow-back" size={24} color="#000" />
        </TouchableOpacity>
        <Text style={styles.title}>Add team member</Text>
      </View>

      {/* Form */}
      <View style={styles.form}>
        <Text style={styles.label}>Phone number</Text>
        <TextInput
          style={styles.input}
          value={phone}
          onChangeText={setPhone}
          keyboardType="phone-pad"
        />

        <Text style={styles.label}>Email</Text>
        <TextInput
          style={styles.input}
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
        />

        <Text style={styles.label}>Select Team Member type</Text>
        <TextInput style={[styles.input, { backgroundColor: '#f2f2f2' }]} value={type} editable={false} />

        {/* Send Button */}
        <TouchableOpacity style={styles.button} onPress={handleSendRequest}>
          <Text style={styles.buttonText}>Send request</Text>
        </TouchableOpacity>
      </View>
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
  title: { fontSize: 18, fontWeight: 'bold', marginLeft: 10 },
  form: { padding: 20 },
  label: { fontSize: 14, fontWeight: '600', marginBottom: 5 },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    marginBottom: 15,
    fontSize: 14,
  },
  button: {
    backgroundColor: '#8A2BE2',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 20,
  },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
});

export default AddTeamMemberScreen;
