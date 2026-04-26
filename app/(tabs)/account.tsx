import { useState } from 'react';
import { StyleSheet, View, Text, Pressable, ScrollView, Switch } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { XendColors, XendRadii } from '../../constants/xend-theme';

const MENU_ITEMS = [
  { icon: 'person-outline' as const, title: 'Account Settings', subtitle: 'Edit your profile and next of kin' },
  { icon: 'shield-checkmark-outline' as const, title: 'Verify Phone Number', subtitle: 'Enable OTP notifications' },
  { icon: 'card-outline' as const, title: 'KYC Verification', subtitle: 'Complete your KYC' },
  { icon: 'chatbubble-outline' as const, title: 'Support', subtitle: 'Chat with our support agents' },
  { icon: 'finger-print-outline' as const, title: 'Biometrics', subtitle: 'Enable Secure Login', hasToggle: true },
  { icon: 'lock-closed-outline' as const, title: 'Security', subtitle: 'Add an extra layer of security' },
];

export default function AccountScreen() {
  const [biometrics, setBiometrics] = useState(false);

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={styles.title}>Account</Text>
        <Pressable>
          <Ionicons name="ellipsis-vertical" size={24} color={XendColors.white} />
        </Pressable>
      </View>

      <View style={styles.profileRow}>
        <View style={styles.avatar}>
          <Ionicons name="person" size={24} color="#8E8E93" />
        </View>
        <Text style={styles.username}>@Michael_Chuks</Text>
        <Pressable style={styles.copyBtn}>
          <Ionicons name="copy-outline" size={18} color={XendColors.textSecondary} />
        </Pressable>
      </View>

      <Pressable style={styles.referralBanner}>
        <View>
          <Text style={styles.referralTitle}>Referral</Text>
          <Text style={styles.referralSubtitle}>Refer friends and earn points</Text>
        </View>
        <Ionicons name="trophy-outline" size={24} color="#FFD700" />
        <Ionicons name="chevron-forward" size={20} color="#FFF" />
      </Pressable>

      <View style={styles.menu}>
        {MENU_ITEMS.map((item, i) => (
          <Pressable key={i} style={styles.menuItem}>
            <View style={styles.menuIconWrap}>
              <Ionicons name={item.icon} size={20} color={XendColors.primaryBlue} />
            </View>
            <View style={styles.menuContent}>
              <Text style={styles.menuTitle}>{item.title}</Text>
              <Text style={styles.menuSubtitle}>{item.subtitle}</Text>
            </View>
            {item.hasToggle ? (
              <Switch
                value={biometrics}
                onValueChange={setBiometrics}
                trackColor={{ false: '#3A3A3C', true: XendColors.primaryBlue }}
                thumbColor="#FFF"
              />
            ) : (
              <Ionicons name="chevron-forward" size={18} color={XendColors.textSecondary} />
            )}
          </Pressable>
        ))}
      </View>

      <View style={{ height: 100 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: XendColors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 16,
  },
  title: {
    color: XendColors.white,
    fontSize: 28,
    fontWeight: '700',
  },
  profileRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 20,
    gap: 12,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#2C2C2E',
    borderWidth: 1.5,
    borderColor: XendColors.primaryBlue,
    alignItems: 'center',
    justifyContent: 'center',
  },
  username: {
    color: XendColors.white,
    fontSize: 16,
    fontWeight: '600',
    flex: 1,
  },
  copyBtn: {
    padding: 4,
  },
  referralBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 20,
    backgroundColor: XendColors.primaryBlue,
    borderRadius: XendRadii.lg,
    padding: 16,
    marginBottom: 20,
    gap: 12,
  },
  referralTitle: {
    color: XendColors.white,
    fontSize: 16,
    fontWeight: '700',
  },
  referralSubtitle: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 12,
  },
  menu: {
    marginHorizontal: 20,
    backgroundColor: XendColors.card,
    borderRadius: XendRadii.lg,
    overflow: 'hidden',
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: XendColors.cardBorder,
  },
  menuIconWrap: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: 'rgba(38,70,196,0.15)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  menuContent: {
    flex: 1,
  },
  menuTitle: {
    color: XendColors.white,
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 2,
  },
  menuSubtitle: {
    color: XendColors.textSecondary,
    fontSize: 12,
  },
});