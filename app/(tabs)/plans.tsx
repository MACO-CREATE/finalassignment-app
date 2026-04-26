import { StyleSheet, View, Text, Pressable, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { XendColors, XendRadii } from '../../constants/xend-theme';

export default function PlansScreen() {
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={styles.title}>Plans</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardLabel}>SAVINGS PLAN</Text>
        <Text style={styles.cardBalance}>USD 0.00</Text>
      </View>

      <View style={styles.actionCards}>
        <View style={[styles.actionCard, styles.actionCardOrange]}>
          <View style={styles.actionIconWrap}>
            <Ionicons name="star-outline" size={24} color={XendColors.orange} />
          </View>
          <Text style={[styles.actionTitle, { color: XendColors.orange }]}>Create Plan</Text>
          <Text style={styles.actionDesc}>Create a new fixed savings plan</Text>
        </View>
        <View style={[styles.actionCard, styles.actionCardBlue]}>
          <View style={styles.actionIconWrap}>
            <Ionicons name="calculator-outline" size={24} color={XendColors.primaryBlue} />
          </View>
          <Text style={[styles.actionTitle, { color: XendColors.primaryBlue }]}>Interest Calculator</Text>
          <Text style={styles.actionDesc}>Calculate the interest on your savings</Text>
        </View>
      </View>

      <Text style={styles.sectionTitle}>ALL SAVINGS PLANS</Text>
      <View style={styles.plansGrid}>
        <View style={styles.planCard}>
          <Text style={styles.planLabel}>FLEXIBLE SAVINGS</Text>
          <Text style={styles.planBalance}>$0.00</Text>
          <Pressable style={styles.planBtn}>
            <Ionicons name="add-circle" size={16} color="#FFF" />
            <Text style={styles.planBtnText}>ADD FUNDS</Text>
          </Pressable>
        </View>
        <View style={styles.planCard}>
          <Text style={styles.planLabel}>FIXED SAVINGS</Text>
          <Text style={styles.planBalance}>$0.00</Text>
          <Pressable style={styles.planBtn}>
            <Ionicons name="list" size={16} color="#FFF" />
            <Text style={styles.planBtnText}>VIEW ALL PLANS</Text>
          </Pressable>
        </View>
      </View>

      <Text style={styles.sectionTitle}>TODAY'S RATE</Text>
      <Text style={styles.rateText}>This rate is updated daily (Apr 13, 2026 02:43 AM)</Text>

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
    paddingBottom: 16,
  },
  title: {
    color: XendColors.white,
    fontSize: 28,
    fontWeight: '700',
  },
  card: {
    marginHorizontal: 20,
    backgroundColor: XendColors.primaryBlue,
    borderRadius: XendRadii.lg,
    padding: 20,
    marginBottom: 16,
  },
  cardLabel: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: 11,
    fontWeight: '600',
    letterSpacing: 1,
    marginBottom: 8,
  },
  cardBalance: {
    color: XendColors.white,
    fontSize: 24,
    fontWeight: '700',
  },
  actionCards: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    gap: 12,
    marginBottom: 24,
  },
  actionCard: {
    flex: 1,
    backgroundColor: XendColors.card,
    borderRadius: XendRadii.md,
    padding: 16,
    borderWidth: 1,
  },
  actionCardOrange: {
    borderColor: XendColors.orange,
  },
  actionCardBlue: {
    borderColor: XendColors.primaryBlue,
  },
  actionIconWrap: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: '#2C2C2E',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  actionTitle: {
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 4,
  },
  actionDesc: {
    color: XendColors.textSecondary,
    fontSize: 12,
    lineHeight: 18,
  },
  sectionTitle: {
    color: XendColors.textSecondary,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1,
    marginHorizontal: 20,
    marginBottom: 12,
  },
  plansGrid: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    gap: 12,
    marginBottom: 24,
  },
  planCard: {
    flex: 1,
    backgroundColor: XendColors.card,
    borderRadius: XendRadii.md,
    padding: 16,
  },
  planLabel: {
    color: XendColors.textSecondary,
    fontSize: 10,
    fontWeight: '600',
    letterSpacing: 1,
    marginBottom: 8,
  },
  planBalance: {
    color: XendColors.white,
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 16,
  },
  planBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: XendColors.primaryBlue,
    borderRadius: XendRadii.pill,
    paddingHorizontal: 12,
    paddingVertical: 8,
    alignSelf: 'flex-start',
  },
  planBtnText: {
    color: '#FFF',
    fontSize: 11,
    fontWeight: '600',
  },
  rateText: {
    color: XendColors.textSecondary,
    fontSize: 12,
    marginHorizontal: 20,
  },
});