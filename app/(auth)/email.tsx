import { StyleSheet, View, Text } from 'react-native';
import { router } from 'expo-router';
import { XendColors } from '../../constants/xend-theme';
import { LabeledField } from '../../components/LabeledField';
import { PrimaryButton } from '../../components/PrimaryButton';
import { TrustFooter } from '../../components/TrustFooter';
import { SupportChatButton } from '../../components/SupportChatButton';

export default function EmailScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.topRight}>
        <SupportChatButton />
      </View>

      <Text style={styles.welcome}>Welcome</Text>
      <Text style={styles.subtitle}>Enter your email address</Text>

      <View style={styles.form}>
        <LabeledField
          label="Email"
          placeholder="Enter your Email"
          leftIcon="mail-outline"
          keyboardType="email-address"
          autoComplete="email"
        />
      </View>

      <PrimaryButton
        label="Continue"
        variant="navy"
        onPress={() => router.push('/(auth)/login')}
        style={styles.continueBtn}
      />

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
  topRight: {
    alignSelf: 'flex-end',
    marginBottom: 20,
  },
  welcome: {
    color: XendColors.white,
    fontSize: 32,
    fontWeight: '700',
    marginBottom: 8,
  },
  subtitle: {
    color: XendColors.white,
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 24,
  },
  form: {
    marginBottom: 24,
  },
  continueBtn: {
    width: '100%',
  },
  footer: {
    marginTop: 'auto',
    paddingBottom: 20,
  },
});