import { useState } from 'react';
import { StyleSheet, View, Text, Pressable, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { XendColors, XendRadii } from '../../constants/xend-theme';
import { SupportChatButton } from '../../components/SupportChatButton';

const QUICK_ACTIONS = [
  { icon: 'business-outline' as const, label: 'To Bank', badge: 'NEW' },
  { icon: 'time-outline' as const, label: 'Withdraw' },
  { icon: 'bookmark-outline' as const, label: 'Save' },
  { icon: 'trending-up-outline' as const, label: 'Invest' },
  { icon: 'bar-chart-outline' as const, label: 'High Yield', badge: '1' },
  { icon: 'swap-vertical-outline' as const, label: 'Swap' },
];

const TODOS = [
  { id: 1, text: 'Update your profile.', completed: false },
  { id: 2, text: 'Verify your Phone Number', completed: false },
  { id: 3, text: 'Complete KYC Verification Check', completed: false },
];

export default function HomeScreen() {
  const [hidden, setHidden] = useState(false);
  const [todos, setTodos] = useState(TODOS);

  const toggleTodo = (id: number) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <View style={styles.profileRow}>
          <View style={styles.avatar}>
            <Ionicons name="person" size={20} color="#8E8E93" />
          </View>
          <View>
            <Text style={styles.greeting}>Hi, @Michael_Chuks</Text>
            <Text style={styles.subGreeting}>Start saving now</Text>
          </View>
        </View>
        <SupportChatButton />
      </View>

      <View style={styles.card}>
        <View style={styles.cardTop}>
          <Text style={styles.cardLabel}>PORTFOLIO BALANCE</Text>
          <Pressable onPress={() => setHidden(!hidden)} style={styles.historyRow}>
            <Ionicons name={hidden ? 'eye-off-outline' : 'eye-outline'} size={16} color="#FFF" />
            <Text style={styles.historyText}>Transaction History {'>'}</Text>
          </Pressable>
        </View>
        <Text style={styles.balance}>{hidden ? '**********' : '₦ 2,450,120.00'}</Text>

        <View style={styles.cardBottom}>
          <View style={styles.savingsRow}>
            <Ionicons name="leaf-outline" size={20} color={XendColors.primaryBlue} />
            <View>
              <Text style={styles.savingsLabel}>Total Savings</Text>
              <Text style={styles.savingsValue}>{hidden ? '**********' : '₦ 890,000.00'}</Text>
            </View>
          </View>
          <Pressable style={styles.plansBtn}>
            <Text style={styles.plansText}>Plans {'>'}</Text>
          </Pressable>
        </View>
      </View>

      <Text style={styles.sectionTitle}>QUICK ACTIONS</Text>
      <View style={styles.actionsGrid}>
        {QUICK_ACTIONS.map((action, i) => (
          <View key={i} style={styles.actionItem}>
            <View style={styles.actionIconWrap}>
              {action.badge && (
                <View style={[styles.badge, action.badge === 'NEW' ? styles.badgeNew : styles.badgeRed]}>
                  <Text style={styles.badgeText}>{action.badge}</Text>
                </View>
              )}
              <Ionicons name={action.icon} size={24} color="#2646C4" />
            </View>
            <Text style={styles.actionLabel}>{action.label}</Text>
          </View>
        ))}
      </View>

      <Text style={styles.sectionTitle}>TO DO</Text>
      <View style={styles.todoList}>
        {todos.map((todo) => (
          <Pressable
            key={todo.id}
            style={styles.todoItem}
            onPress={() => toggleTodo(todo.id)}>
            <View style={[styles.checkbox, todo.completed && styles.checkboxChecked]}>
              {todo.completed && <Ionicons name="checkmark" size={14} color="#FFF" />}
            </View>
            <Text style={[styles.todoText, todo.completed && styles.todoTextCompleted]}>
              {todo.text}
            </Text>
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
  profileRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#2C2C2E',
    borderWidth: 1.5,
    borderColor: XendColors.primaryBlue,
    alignItems: 'center',
    justifyContent: 'center',
  },
  greeting: {
    color: XendColors.white,
    fontSize: 16,
    fontWeight: '700',
  },
  subGreeting: {
    color: XendColors.textSecondary,
    fontSize: 12,
  },
  card: {
    marginHorizontal: 20,
    backgroundColor: XendColors.primaryBlue,
    borderRadius: XendRadii.lg,
    padding: 20,
    marginBottom: 24,
  },
  cardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  cardLabel: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: 11,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
  historyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  historyText: {
    color: 'rgba(255,255,255,0.9)',
    fontSize: 12,
  },
  balance: {
    color: XendColors.white,
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 16,
  },
  cardBottom: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#E8EEFB',
    borderRadius: XendRadii.md,
    padding: 12,
  },
  savingsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  savingsLabel: {
    color: XendColors.primaryBlue,
    fontSize: 12,
    fontWeight: '600',
  },
  savingsValue: {
    color: XendColors.primaryBlue,
    fontSize: 16,
    fontWeight: '700',
  },
  plansBtn: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: XendColors.primaryBlue,
    borderRadius: XendRadii.pill,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  plansText: {
    color: XendColors.primaryBlue,
    fontSize: 12,
    fontWeight: '600',
  },
  sectionTitle: {
    color: XendColors.textSecondary,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1,
    marginHorizontal: 20,
    marginBottom: 12,
  },
  actionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  actionItem: {
    width: '33.33%',
    alignItems: 'center',
    marginBottom: 16,
  },
  actionIconWrap: {
    width: 56,
    height: 56,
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
  badge: {
    position: 'absolute',
    top: -4,
    right: -4,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    zIndex: 1,
  },
  badgeNew: {
    backgroundColor: '#FF3B30',
  },
  badgeRed: {
    backgroundColor: '#FF3B30',
  },
  badgeText: {
    color: '#FFF',
    fontSize: 9,
    fontWeight: '700',
  },
  todoList: {
    marginHorizontal: 20,
    gap: 8,
  },
  todoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: XendColors.card,
    borderRadius: XendRadii.md,
    padding: 16,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 4,
    borderWidth: 1.5,
    borderColor: XendColors.primaryBlue,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxChecked: {
    backgroundColor: XendColors.primaryBlue,
    borderColor: XendColors.primaryBlue,
  },
  todoText: {
    color: XendColors.white,
    fontSize: 14,
  },
  todoTextCompleted: {
    textDecorationLine: 'line-through',
    color: XendColors.textSecondary,
  },
});