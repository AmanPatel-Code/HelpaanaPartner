// App.tsx
import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Ionicons from 'react-native-vector-icons/Ionicons';

import { UserProvider } from './src/context/UserContext';

import LoginScreen from './src/screens/LoginScreen';
import RegisterScreen from './src/screens/RegisterScreen';
import HomeScreen from './src/screens/HomeScreen';
import CartScreen from './src/screens/CartScreen';
import WalletScreen from './src/screens/WalletScreen';
import OtpScreen from './src/screens/OtpScreen';
import ProfileScreen from './src/screens/ProfileScreen';
import EditProfileScreen from './src/screens/EditProfileScreen';
import MyTeamScreen from './src/screens/MyTeamScreen';
import AddTeamMemberScreen from './src/screens/AddTeamMemberScreen';
import JobHistoryScreen from './src/screens/JobHistoryScreen';
import MyHubScreen from './src/screens/MyHubScreen';
import CreditsScreen from './src/screens/CreditsScreen';
import AddCreditsScreen from './src/screens/AddCreditsScreen';
import SelectPaymentMethodScreen from './src/screens/SelectPaymentMethodScreen';
import LoansScreen from './src/screens/LoansScreen';
import HelpCenterScreen from './src/screens/HelpCenterScreen';
import SOSHelplineScreen from './src/screens/SOSHelplineScreen';
import AllIssuesScreen from './src/screens/AllIssuesScreen';
import ProfileIssuesScreen from './src/screens/ProfileIssuesScreen';
import FinancialDetailsScreen from './src/screens/FinancialDetailsScreen';



export type RootStackParamList = {
  Login: undefined;
  Register: undefined;
  MainTabs: undefined;
  Otp: { phone: string };
  EditProfileScreen: undefined;
  MyTeam: undefined;
  Profile: undefined;
  AddTeamMemberScreen: undefined;
  JobHistoryScreen: undefined;
  MyHubScreen: undefined;
  CreditsScreen: undefined;
  AddCreditsScreen: undefined;
  SelectPaymentMethodScreen: undefined;
  LoansScreen: undefined;
  HelpCenterScreen: undefined;
  SOSHelplineScreen: undefined;
  AllIssuesScreen: undefined;
  ProfileIssuesScreen: undefined;
  FinancialDetailsScreen: undefined;
};

export type MainTabParamList = {
  Home: undefined;
  Cart: undefined;
  Wallet: undefined;
  Profile: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<MainTabParamList>();

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ color, size }) => {
          let iconName: string;
          switch (route.name) {
            case 'Home':
              iconName = 'home-outline';
              break;
            case 'Cart':
              iconName = 'cart-outline';
              break;
            case 'Wallet':
              iconName = 'wallet-outline';
              break;
            default:
              iconName = 'person-outline';
              break;
          }
          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#ff7f00',
        tabBarInactiveTintColor: 'gray',
        headerShown: false,
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Cart" component={CartScreen} />
      <Tab.Screen name="Wallet" component={WalletScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <UserProvider>
      <SafeAreaProvider>
        <NavigationContainer>
          <Stack.Navigator initialRouteName="Login">
            <Stack.Screen name="Login" component={LoginScreen} options={{ headerShown: false }} />
            <Stack.Screen name="Register" component={RegisterScreen} options={{ headerShown: false }} />
            <Stack.Screen name="Otp" component={OtpScreen} options={{ headerShown: false }} />
            <Stack.Screen name="MainTabs" component={MainTabs} options={{ headerShown: false }} />
            <Stack.Screen name="EditProfileScreen" component={EditProfileScreen} options={{ headerShown: false }} />
            <Stack.Screen name="MyTeam" component={MyTeamScreen} options={{ headerShown: false }} />
            <Stack.Screen name="AddTeamMemberScreen" component={AddTeamMemberScreen} options={{ headerShown: false }} />
            <Stack.Screen name="JobHistoryScreen" component={JobHistoryScreen} options={{ headerShown: false }} />
            <Stack.Screen name="MyHubScreen" component={MyHubScreen} options={{ headerShown: false }} />
            <Stack.Screen name="CreditsScreen" component={CreditsScreen} options={{ headerShown: false }} />
            <Stack.Screen name="AddCreditsScreen" component={AddCreditsScreen} options={{ headerShown: false }} />
            <Stack.Screen name="SelectPaymentMethodScreen" component={SelectPaymentMethodScreen} />
            <Stack.Screen name="LoansScreen" component={LoansScreen} options={{ headerShown: false }} />
            <Stack.Screen name="HelpCenterScreen" component={HelpCenterScreen} options={{ headerShown: false }} />
            <Stack.Screen name="SOSHelplineScreen" component={SOSHelplineScreen} options={{ headerShown: false }} />
            <Stack.Screen name="AllIssuesScreen" component={AllIssuesScreen} options={{ headerShown: false }} />
            <Stack.Screen name="ProfileIssuesScreen" component={ProfileIssuesScreen} options={{ headerShown: false }} />
            <Stack.Screen name="FinancialDetailsScreen" component={FinancialDetailsScreen} options={{ headerShown: false }} />

          </Stack.Navigator>
        </NavigationContainer>
      </SafeAreaProvider>
    </UserProvider>
  );
}
