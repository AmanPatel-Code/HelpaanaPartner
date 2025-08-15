// screens/MyTeamScreen.tsx
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { StackNavigationProp } from '@react-navigation/stack';
import { RouteProp } from '@react-navigation/native';
import { RootStackParamList } from '../../App';

type MyTeamScreenNavigationProp = StackNavigationProp<RootStackParamList, 'MyTeam'>;
type MyTeamScreenRouteProp = RouteProp<RootStackParamList, 'MyTeam'>;

type Props = {
  navigation: MyTeamScreenNavigationProp;
  route: MyTeamScreenRouteProp;
};

const MyTeamScreen: React.FC<Props> = ({ navigation }) => {
  return (
    <SafeAreaView style={styles.safeArea}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Icon name="arrow-back" size={24} color="#000" />
        </TouchableOpacity>
        <Text style={styles.title}>My Team</Text>
        <View style={styles.headerRight}>
          <TouchableOpacity style={{ marginRight: 15 }}>
            <Icon name="edit" size={22} color="#000" />
          </TouchableOpacity>
          <TouchableOpacity onPress={() => navigation.navigate('AddTeamMemberScreen')}>
            <Icon name="add" size={26} color="#000" />
          </TouchableOpacity>

        </View>
      </View>

      {/* Body */}
      <View style={styles.body}>
        <Text style={styles.emptyText}>You have no team members.</Text>
        <TouchableOpacity onPress={() => navigation.navigate('AddTeamMemberScreen')}>
            <Text style={styles.addMember}>Add Team Members +</Text>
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
    paddingHorizontal: 15,
    paddingVertical: 10,
    justifyContent: 'space-between',
  },
  title: { fontSize: 18, fontWeight: 'bold', flex: 1, marginLeft: 10 },
  headerRight: { flexDirection: 'row', alignItems: 'center' },
  body: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  emptyText: { fontSize: 16, color: '#000', marginBottom: 8 },
  addMember: { fontSize: 15, color: '#6A1B9A', fontWeight: '600' },
});

export default MyTeamScreen;
