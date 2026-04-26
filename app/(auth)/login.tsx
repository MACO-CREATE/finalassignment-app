import { useState } from 'react';
import { StyleSheet, View, Text, Pressable } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { XendColors } from '../../constants/xend-theme';
import { XendLogo } from '../../components/XendLogo';
import { LabeledField } from '../../components/LabeledField';
import { PrimaryButton } from '../../components/PrimaryButton';
import { TrustFooter } from '../../components/TrustFooter';
import { SupportChatButton } from '../../components/SupportChatButton';

export default function LoginScreen() {
  const [email] = useState('Michael_Chuks');

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <XendLogo compact />
        <SupportChatButton />
      </View>

      <View style={styles.profileRow}>
        <View style={styles.avatar}>
          <Ionicons name="person" size={24} color="#8E8E93" />
        </View>
        <Text style={styles.welcomeText}>Welcome, {email}</Text>
      </View>

      <Text style={styles.title}>Enter your password</Text>

      <View style={styles.form}>
        <LabeledField
          label="Your Password"
          placeholder="Enter your password"
          leftIcon="lock-closed-outline"
          secure
        />
      </View>

      <Pressable onPress={() => {}}>
        <Text style={styles.forgot}>Forgot Password?</Text>
      </Pressable>

      <View style={styles.faceIdWrap}>
        <Pressable style={styles.faceIdBtn} onPress={() => {}}>
          <Ionicons name="scan-outline" size={28} color={XendColors.orange} />
        </Pressable>
      </View>

      <PrimaryButton
        label="Login"
        variant="navy"
        onPress={() => router.replace('/(tabs)')}
        style={styles.loginBtn}
      />

      <View style={styles.switchRow}>
        <Text style={styles.switchText}>Not you? </Text>
        <Pressable onPress={() => router.replace('/(auth)/welcome')}>
          <Text style={styles.switchLink}>Switch account</Text>
        </Pressable>
      </View>

      <View style={styles.footer}>
        <TrustFooter />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: XendColors.background,
    paddingHorizontal: 20,
    paddingTop: 60,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  profileRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 24,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#2C2C2E',
    borderWidth: 2,
    borderColor: XendColors.primaryBlue,
    alignItems: 'center',
    justifyContent: 'center',
  },
  welcomeText: {
    color: XendColors.white,
    fontSize: 16,
    fontWeight: '600',
  },
  title: {
    color: XendColors.white,
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 16,
  },
  form: {
    marginBottom: 12,
  },
  forgot: {
    color: XendColors.white,
    fontSize: 13,
    fontWeight: '500',
    textAlign: 'right',
    marginBottom: 24,
  },
  faceIdWrap: {
    alignItems: 'center',
    marginBottom: 24,
  },
  faceIdBtn: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#2C2C2E',
    alignItems: 'center',
    justifyContent: 'center',
  },
  loginBtn: {
    width: '100%',
    marginBottom: 16,
  },
  switchRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 24,
  },
  switchText: {
    color: XendColors.textSecondary,
    fontSize: 14,
  },
  switchLink: {
    color: XendColors.orange,
    fontSize: 14,
    fontWeight: '600',
  },
  footer: {
    marginTop: 'auto',
    paddingBottom: 20,
  },
});