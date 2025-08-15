// screens/ProfileScreen.tsx
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialIcons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import { StackNavigationProp } from '@react-navigation/stack';
import { RouteProp } from '@react-navigation/native';
import { useUser } from '../context/UserContext';
import { RootStackParamList } from '../../App';

type ProfileScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Profile'>;
type ProfileScreenRouteProp = RouteProp<RootStackParamList, 'Profile'>;

type Props = {
  navigation: ProfileScreenNavigationProp;
  route: ProfileScreenRouteProp;
};

const ProfileScreen: React.FC<Props> = ({ navigation }) => {
  const { user } = useUser();

  const renderMenuItem = (
    icon: string,
    title: string,
    subtitle?: string,
    iconFamily: string = 'MaterialCommunityIcons',
    onPress?: () => void
  ) => {
    const IconComponent =
      iconFamily === 'FontAwesome' ? FontAwesome : MaterialCommunityIcons;
    return (
      <TouchableOpacity style={styles.menuItem} onPress={onPress}>
        <View style={styles.menuLeft}>
          <IconComponent name={icon} size={22} color="#000" />
          <View style={styles.menuText}>
            <Text style={styles.menuTitle}>{title}</Text>
            {subtitle && <Text style={styles.menuSubtitle}>{subtitle}</Text>}
          </View>
        </View>
        <Icon name="chevron-right" size={22} color="#999" />
      </TouchableOpacity>
    );
  };

  const renderFooterLink = (title: string) => (
    <TouchableOpacity>
      <Text style={styles.footerLink}>{title}</Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Icon name="arrow-back" size={24} color="#000" />
          </TouchableOpacity>
        </View>

        {/* Profile Info */}
        <TouchableOpacity
          style={styles.profileSection}
          onPress={() => navigation.navigate('EditProfileScreen')}
        >
          <Image
            source={
              user.profileImage
                ? { uri: user.profileImage }
                : require('../assets/default-avatar.png')
            }
            style={styles.avatar}
          />
          <Text style={styles.name}>{user.name}</Text>
        </TouchableOpacity>

        {/* Menu Items */}
        {renderMenuItem(
          'account-group-outline',
          'My Team',
          undefined,
          'MaterialCommunityIcons',
          () => navigation.navigate('MyTeam')
        )}
        {renderMenuItem(
          'briefcase-outline',
          'Job history',
           undefined,
          'MaterialCommunityIcons',
          () => navigation.navigate('JobHistoryScreen') // Navigate to JobHistoryScreen
        )}
        {renderMenuItem(
          'map-outline',
          'My Hub',
          'New!',
          'MaterialCommunityIcons',
          () => navigation.navigate('MyHubScreen')
        )}

        {renderMenuItem(
          'credit-card-outline',
          'Credits',
          undefined,
          'MaterialCommunityIcons',
          () => navigation.navigate('CreditsScreen')
        )}

        {renderMenuItem(
          'bank-outline',
          'Loans',
          undefined,
          'MaterialCommunityIcons',
          () => navigation.navigate('LoansScreen')
        )}
        {renderMenuItem(
          'help-circle-outline',
          'Help Center',
          undefined,
          'MaterialCommunityIcons',
          () => navigation.navigate('HelpCenterScreen')
        )}

        {renderMenuItem('gift-outline', 'Invite a friend to Helpaana')}
        {renderMenuItem('cart-outline', 'Helpaana Shop')}

        {/* Section Divider */}
        <View style={styles.divider} />

        {renderMenuItem(
          'currency-inr',
          'Financial details',
          'GST, PAN and Bank information',
          'MaterialCommunityIcons',
          () => navigation.navigate('FinancialDetailsScreen')
        )}

        {renderMenuItem('whatsapp', 'Send WhatsApp updates', 'Off', 'FontAwesome')}
        {renderMenuItem('translate', 'Change language', 'English')}

        {/* Footer Links */}
        <View style={styles.footer}>
          {renderFooterLink('Contact us')}
          {renderFooterLink('Terms of use')}
          {renderFooterLink('Privacy policy')}
          {renderFooterLink('Welfare policy')}
          {renderFooterLink('Rate us on the App Store')}
          {renderFooterLink('Download Helpaana app')}
          {renderFooterLink('Logout')}
          {renderFooterLink('Delete account')}
          <Text style={styles.version}>v3.85 276</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#fff' },
  container: { flex: 1 },
  header: { padding: 15, flexDirection: 'row', alignItems: 'center' },
  profileSection: { alignItems: 'center', paddingVertical: 15 },
  avatar: { width: 60, height: 60, borderRadius: 30, backgroundColor: '#eee' },
  name: { fontSize: 18, fontWeight: 'bold', marginTop: 8 },
  menuItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderBottomWidth: 0.5,
    borderBottomColor: '#ddd',
  },
  menuLeft: { flexDirection: 'row', alignItems: 'center' },
  menuText: { marginLeft: 15 },
  menuTitle: { fontSize: 15, fontWeight: '600' },
  menuSubtitle: { fontSize: 13, color: '#777', marginTop: 2 },
  divider: { height: 8, backgroundColor: '#f5f5f5', marginVertical: 8 },
  footer: { padding: 20, backgroundColor: '#f9f9f9' },
  footerLink: { fontSize: 14, color: '#333', paddingVertical: 5 },
  version: { fontSize: 12, color: '#999', marginTop: 15 },
});

export default ProfileScreen;
