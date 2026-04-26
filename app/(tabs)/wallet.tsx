import { useState } from 'react';
import { StyleSheet, View, Text, Pressable, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { XendColors, XendRadii } from '../../constants/xend-theme';

const TABS = ['Stablecoins', 'Utility', 'Memes 🔥'];

const ASSETS = [
  { symbol: 'CNGN', name: 'Compliant Naira', icon: 'N', color: '#8B5CF6', balance: '1,200.00', usd: '1,200' },
  { symbol: 'USDT', name: 'Tether USD', icon: 'T', color: '#26A17B', balance: '1,200.00', usd: '1,200' },
  { symbol: 'USDC', name: 'USD Coin', icon: '$', color: '#2775CA', balance: '1,200.00', usd: '1,200' },
];

const TOP_ACTIONS = [
  { icon: 'add-outline' as const, label: 'Add Fund' },
  { icon: 'time-outline' as const, label: 'Withdraw' },
  { icon: 'swap-vertical-outline' as const, label: 'Swap' },
  { icon: 'document-text-outline' as const, label: 'Statement' },
];

export default function WalletScreen() {
  const [activeTab, setActiveTab] = useState(0);
  const [hidden, setHidden] = useState(false);

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={styles.title}>Wallets</Text>
      </View>

      <View style={styles.card}>
        <View style={styles.cardTop}>
          <Text style={styles.cardLabel}>My Asset Portfolio</Text>
          <Pressable onPress={() => setHidden(!hidden)}>
            <Ionicons name={hidden ? 'eye-off-outline' : 'eye-outline'} size={20} color="#FFF" />
          </Pressable>
        </View>
        <Text style={styles.balance}>{hidden ? '**********' : '$ 12,480.22'}</Text>
      </View>

      <View style={styles.actionsRow}>
        {TOP_ACTIONS.map((action, i) => (
          <View key={i} style={styles.actionItem}>
            <View style={styles.actionIconWrap}>
              <Ionicons name={action.icon} size={22} color="#2646C4" />
            </View>
            <Text style={styles.actionLabel}>{action.label}</Text>
          </View>
        ))}
      </View>

      <View style={styles.tabs}>
        {TABS.map((tab, i) => (
          <Pressable
            key={i}
            onPress={() => setActiveTab(i)}
            style={[styles.tab, activeTab === i && styles.tabActive]}>
            <Text style={[styles.tabText, activeTab === i && styles.tabTextActive]}>{tab}</Text>
          </Pressable>
        ))}
      </View>

      <View style={styles.assetList}>
        {ASSETS.map((asset, i) => (
          <View key={i} style={styles.assetItem}>
            <View style={[styles.assetIcon, { backgroundColor: asset.color }]}>
              <Text style={styles.assetIconText}>{asset.icon}</Text>
            </View>
            <View style={styles.assetInfo}>
              <Text style={styles.assetSymbol}>{asset.symbol}</Text>
              <Text style={styles.assetName}>{asset.name}</Text>
            </View>
            <View style={styles.assetValues}>
              <Text style={styles.assetBalance}>{hidden ? '******' : asset.balance}</Text>
              <Text style={styles.assetUsd}>≈ ${hidden ? '****' : asset.usd}</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color={XendColors.textSecondary} />
          </View>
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
    marginBottom: 20,
  },
  cardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  cardLabel: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 14,
  },
  balance: {
    color: XendColors.white,
    fontSize: 28,
    fontWeight: '700',
  },
  actionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  actionItem: {
    alignItems: 'center',
  },
  actionIconWrap: {
    width: 52,
    height: 52,
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  actionLabel: {
    color: XendColors.textSecondary,
    fontSize: 12,
  },
  tabs: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginBottom: 20,
    gap: 8,
  },
  tab: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: XendRadii.pill,
    backgroundColor: XendColors.card,
  },
  tabActive: {
    backgroundColor: XendColors.primaryBlue,
  },
  tabText: {
    color: XendColors.textSecondary,
    fontSize: 13,
    fontWeight: '600',
  },
  tabTextActive: {
    color: XendColors.white,
  },
  assetList: {
    paddingHorizontal: 20,
    gap: 12,
  },
  assetItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: XendColors.card,
    borderRadius: XendRadii.md,
    padding: 16,
  },
  assetIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  assetIconText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '700',
  },
  assetInfo: {
    flex: 1,
    marginLeft: 12,
  },
  assetSymbol: {
    color: XendColors.white,
    fontSize: 15,
    fontWeight: '700',
  },
  assetName: {
    color: XendColors.textSecondary,
    fontSize: 12,
  },
  assetValues: {
    alignItems: 'flex-end',
    marginRight: 8,
  },
  assetBalance: {
    color: XendColors.white,
    fontSize: 15,
    fontWeight: '700',
  },
  assetUsd: {
    color: XendColors.textSecondary,
    fontSize: 12,
  },
});