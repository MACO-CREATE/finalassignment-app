import { StyleSheet, View, Text, Pressable, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Clipboard from 'expo-clipboard';
import { XendColors, XendRadii } from '../../constants/xend-theme';
import { PrimaryButton } from '../../components/PrimaryButton';

export default function ReferralScreen() {
  const referralCode = 'XEND-MICHAEL';

  const copyToClipboard = async () => {
    await Clipboard.setStringAsync(referralCode);
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={styles.title}>Referral</Text>
        <Text style={styles.subtitle}>
          Share your code and earn rewards with every friend who joins.
        </Text>
      </View>

      <View style={styles.rewardsCard}>
        <View style={styles.rewardsIconWrap}>
          <Ionicons name="gift-outline" size={28} color="#FFF" />
        </View>
        <View style={styles.rewardsContent}>
          <Text style={styles.rewardsTitle}>Rewards</Text>
          <Text style={styles.rewardsDesc}>
            Let's grow together — refer your friends and family with your referral code.
          </Text>
        </View>
      </View>

      <View style={styles.codeCard}>
        <Text style={styles.codeLabel}>Your referral code</Text>
        <Text style={styles.codeValue}>{referralCode}</Text>
        <Pressable style={styles.copyRow} onPress={copyToClipboard}>
          <Ionicons name="copy-outline" size={16} color={XendColors.primaryBlue} />
          <Text style={styles.copyText}>Copy code</Text>
        </Pressable>
      </View>

      <View style={styles.statsRow}>
        <View style={styles.statCard}>
          <Text style={styles.statValue}>0</Text>
          <Text style={styles.statLabel}>Referrals</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statValue}>0</Text>
          <Text style={styles.statLabel}>Points</Text>
        </View>
      </View>

      <PrimaryButton
        label="Share invite link"
        variant="blue"
        onPress={() => {}}
        style={styles.shareBtn}
      />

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
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 20,
  },
  title: {
    color: XendColors.white,
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 8,
  },
  subtitle: {
    color: XendColors.textSecondary,
    fontSize: 14,
    lineHeight: 20,
  },
  rewardsCard: {
    flexDirection: 'row',
    marginHorizontal: 20,
    backgroundColor: XendColors.primaryBlue,
    borderRadius: XendRadii.lg,
    padding: 20,
    marginBottom: 16,
    gap: 16,
  },
  rewardsIconWrap: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  rewardsContent: {
    flex: 1,
  },
  rewardsTitle: {
    color: XendColors.white,
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 4,
  },
  rewardsDesc: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 13,
    lineHeight: 18,
  },
  codeCard: {
    marginHorizontal: 20,
    backgroundColor: XendColors.card,
    borderRadius: XendRadii.md,
    padding: 20,
    marginBottom: 16,
  },
  codeLabel: {
    color: XendColors.textSecondary,
    fontSize: 12,
    marginBottom: 8,
  },
  codeValue: {
    color: XendColors.white,
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 12,
  },
  copyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  copyText: {
    color: XendColors.primaryBlue,
    fontSize: 14,
    fontWeight: '600',
  },
  statsRow: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    gap: 12,
    marginBottom: 24,
  },
  statCard: {
    flex: 1,
    backgroundColor: XendColors.card,
    borderRadius: XendRadii.md,
    padding: 20,
    alignItems: 'center',
  },
  statValue: {
    color: XendColors.white,
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 4,
  },
  statLabel: {
    color: XendColors.textSecondary,
    fontSize: 12,
  },
  shareBtn: {
    marginHorizontal: 20,
  },
});