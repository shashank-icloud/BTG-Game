import React, { useState } from 'react';
import { View, Text, Button, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { StackNavigationProp } from '@react-navigation/stack';
import type { RootStackParamList } from '../navigation/AppNavigator';

const LoginScreen = () => {
  const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();
  const [guestWarning, setGuestWarning] = useState(false);

  const handleSocialLogin = (platform: string) => {
    // TODO: Integrate real social login
    navigation.navigate('Home');
  };

  const handleGuestLogin = () => {
    setGuestWarning(true);
  };

  const handleProceedAsGuest = () => {
    navigation.navigate('Home');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Connect to Beyond The Galaxy</Text>
      <TouchableOpacity style={styles.socialButton} onPress={() => handleSocialLogin('PlatformA')}>
        <Text style={styles.socialText}>Login with Social Platform A</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.socialButton} onPress={() => handleSocialLogin('EmailB')}>
        <Text style={styles.socialText}>Login with Email Service B</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.guestButton} onPress={handleGuestLogin}>
        <Text style={styles.guestText}>Continue as Guest</Text>
      </TouchableOpacity>
      {guestWarning && (
        <View style={styles.warningBox}>
          <Text style={styles.warningText}>Warning: Guest play is not secure and may result in progress loss.</Text>
          <Button title="Proceed Anyway" onPress={handleProceedAsGuest} />
        </View>
      )}
      <TouchableOpacity style={styles.beginButton} onPress={() => navigation.navigate('Home')}>
        <Text style={styles.beginText}>Tap to Begin</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#0a0e1a',
  },
  title: {
    fontSize: 28,
    color: '#fff',
    marginBottom: 40,
    fontWeight: 'bold',
  },
  socialButton: {
    backgroundColor: '#1a73e8',
    padding: 16,
    borderRadius: 8,
    marginVertical: 8,
    width: '80%',
    alignItems: 'center',
  },
  socialText: {
    color: '#fff',
    fontSize: 18,
  },
  guestButton: {
    backgroundColor: '#444',
    padding: 16,
    borderRadius: 8,
    marginVertical: 8,
    width: '80%',
    alignItems: 'center',
  },
  guestText: {
    color: '#fff',
    fontSize: 18,
  },
  warningBox: {
    backgroundColor: '#ffcc00',
    padding: 16,
    borderRadius: 8,
    marginVertical: 8,
    width: '80%',
    alignItems: 'center',
  },
  warningText: {
    color: '#222',
    fontSize: 16,
    marginBottom: 8,
    textAlign: 'center',
  },
  beginButton: {
    backgroundColor: '#00c853',
    padding: 20,
    borderRadius: 12,
    marginTop: 32,
    width: '80%',
    alignItems: 'center',
  },
  beginText: {
    color: '#fff',
    fontSize: 22,
    fontWeight: 'bold',
  },
});

export default LoginScreen;
