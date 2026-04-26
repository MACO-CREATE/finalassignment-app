import { StyleSheet, View, Text, Pressable } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { XendColors } from '../../constants/xend-theme';
import { XendLogo } from '../../components/XendLogo';
import { TrustFooter } from '../../components/TrustFooter';
import { SupportChatButton } from '../../components/SupportChatButton';
import { PrimaryButton } from '../../components/PrimaryButton';

export default function WelcomeScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.topRight}>
        <SupportChatButton />
      </View>

      <View style={styles.content}>
        <View style={styles.avatarWrap}>
          <View style={styles.avatarRing}>
            <View style={styles.avatarInner}>
              <Ionicons name="stats-chart" size={24} color={XendColors.primaryBlue} />
            </View>
          </View>
        </View>

        <Text style={styles.title}>Welcome to the{'\n'}Future of finance</Text>
        <Text style={styles.subtitle}>
          To get started create an account, if you already have an account we will log you in
        </Text>

        <View style={styles.buttons}>
          <PrimaryButton
            label="Continue with Email"
            variant="blue"
            onPress={() => router.push('/(auth)/email')}
            left={<Ionicons name="mail-outline" size={20} color="#FFF" />}
          />
          <PrimaryButton
            label="Continue with Google"
            variant="outline"
            onPress={() => { }}
            left={<Text style={styles.googleIcon}>G</Text>}
          />
          <PrimaryButton
            label="Continue with Apple"
            variant="outline"
            onPress={() => { }}
            left={<Ionicons name="logo-apple" size={20} color="#FFF" />}
          />
        </View>
      </View>

      <TrustFooter />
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
  topRight: {
    alignSelf: 'flex-end',
    marginBottom: 20,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    paddingTop: 40,
  },
  avatarWrap: {
    marginBottom: 32,
  },
  avatarRing: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 4,
    borderColor: '#C4A77D',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#2A2A2A',
  },
  avatarInner: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#8E8E93',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    color: XendColors.white,
    fontSize: 28,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 12,
    lineHeight: 36,
  },
  subtitle: {
    color: XendColors.textSecondary,
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 32,
    paddingHorizontal: 20,
    lineHeight: 20,
  },
  buttons: {
    width: '100%',
    gap: 12,
  },
  googleIcon: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: '700',
  },
});