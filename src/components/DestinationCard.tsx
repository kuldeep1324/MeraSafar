import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Colors } from '../constants/theme';
import { Destination } from '../types/destination';

interface Props {
  item: Destination;
  onPress?: () => void;
}

export function DestinationCard({ item, onPress }: Props) {
  const statusBg =
    item.seasonStatus === 'Go Now'
      ? Colors.primaryLight
      : item.seasonStatus === 'Caution'
      ? '#FEF3C7'
      : '#FEE2E2';

  const statusColor =
    item.seasonStatus === 'Go Now'
      ? Colors.primary
      : item.seasonStatus === 'Caution'
      ? '#B45309'
      : Colors.danger;

  return (
    <TouchableOpacity style={styles.card} activeOpacity={0.85} onPress={onPress}>
      <View style={styles.headerRow}>
        <View>
          <Text style={styles.city}>{item.city}</Text>
          <Text style={styles.state}>{item.state}</Text>
        </View>
        <View style={[styles.badge, { backgroundColor: statusBg }]}>
          <Text style={[styles.badgeText, { color: statusColor }]}>{item.seasonStatus}</Text>
        </View>
      </View>

      <View style={styles.metricsRow}>
        <View style={styles.metric}>
          <Ionicons name="wallet-outline" size={16} color={Colors.primary} />
          <Text style={styles.metricText}>
            ₹{item.dailyBudgetRegular}/day{' '}
            <Text style={styles.muted}>(Peak ₹{item.dailyBudgetPeak})</Text>
          </Text>
        </View>
        <View style={styles.metric}>
          <Ionicons name="shield-checkmark-outline" size={16} color={Colors.accent} />
          <Text style={styles.metricText}>Solo {item.soloSafetyScore}/5</Text>
        </View>
      </View>

      <View style={styles.aiBox}>
        <View style={styles.aiHeader}>
          <Ionicons name="sparkles" size={14} color={Colors.primary} />
          <Text style={styles.aiTitle}>AI 60-Sec Reality Check</Text>
        </View>
        <Text style={styles.aiText}>{item.aiRealitySummary}</Text>
      </View>

      <View style={styles.scamBox}>
        <Ionicons name="warning-outline" size={15} color={Colors.danger} />
        <Text style={styles.scamText}>{item.topScamAlert}</Text>
      </View>

      <Text style={styles.footerText}>
        Based on {item.verifiedReportsCount} verified traveler reports
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.card,
    borderRadius: 16,
    padding: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  city: { fontSize: 20, fontWeight: '700', color: Colors.text },
  state: { fontSize: 13, color: Colors.textMuted, marginTop: 2 },
  badge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 20 },
  badgeText: { fontSize: 12, fontWeight: '700' },
  metricsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  metric: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  metricText: { fontSize: 13, fontWeight: '600', color: Colors.text },
  muted: { fontWeight: '400', color: Colors.textMuted },
  aiBox: {
    backgroundColor: '#F0FDFA',
    padding: 12,
    borderRadius: 12,
    marginBottom: 10,
  },
  aiHeader: { flexDirection: 'row', alignItems: 'center', gap: 5, marginBottom: 4 },
  aiTitle: { fontSize: 12, fontWeight: '700', color: Colors.primary },
  aiText: { fontSize: 13, color: Colors.text, lineHeight: 19 },
  scamBox: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 6,
    backgroundColor: '#FEF2F2',
    padding: 10,
    borderRadius: 10,
    marginBottom: 10,
  },
  scamText: { flex: 1, fontSize: 12, color: Colors.danger, lineHeight: 17 },
  footerText: { fontSize: 11, color: Colors.textMuted, textAlign: 'right' },
});
