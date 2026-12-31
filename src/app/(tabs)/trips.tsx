import { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../../constants/theme';
import { MOCK_TRIPS } from '../../data/mockTrips';
import { TripPlan, ExperienceReport } from '../../types/trip';
import { ExperienceCreatorModal } from '../../components/ExperienceCreatorModal';

export default function TripsScreen() {
  const [trips, setTrips] = useState<TripPlan[]>(MOCK_TRIPS);
  const [reports, setReports] = useState<ExperienceReport[]>([]);
  const [modalVisible, setModalVisible] = useState(false);

  const toggleChecklist = (tripId: string, itemId: string) => {
    setTrips((prev) =>
      prev.map((trip) =>
        trip.id !== tripId
          ? trip
          : {
              ...trip,
              checklist: trip.checklist.map((item) =>
                item.id === itemId ? { ...item, done: !item.done } : item
              ),
            }
      )
    );
  };

  const handleAddReport = (report: ExperienceReport) => {
    setReports((prev) => [report, ...prev]);
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Advisor CTA Banner */}
        <TouchableOpacity
          style={styles.ctaCard}
          activeOpacity={0.85}
          onPress={() => setModalVisible(true)}
        >
          <View style={styles.ctaLeft}>
            <Text style={styles.ctaTitle}>Just Returned From a Trip?</Text>
            <Text style={styles.ctaSub}>Log a 4-part reality report & help solo travelers.</Text>
          </View>
          <Ionicons name="add-circle" size={32} color="#FFFFFF" />
        </TouchableOpacity>

        {/* Newly Logged Reports */}
        {reports.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Your Logged Reports</Text>
            {reports.map((r) => (
              <View key={r.id} style={styles.reportCard}>
                <Text style={styles.reportCity}>{r.city}</Text>
                <Text style={styles.reportMeta}>
                  Season: {r.bestSeason} • ₹{r.regularCost}/day (Peak ₹{r.peakCost})
                </Text>
                <Text style={styles.reportScam}>Scam/Problem: {r.problemOrScam}</Text>
              </View>
            ))}
          </View>
        )}

        {/* Active / Saved Trips */}
        <Text style={styles.sectionTitle}>Planned & Offline Trips</Text>
        {trips.map((trip) => (
          <View key={trip.id} style={styles.tripCard}>
            <View style={styles.tripHeader}>
              <View>
                <Text style={styles.tripCity}>{trip.city}</Text>
                <Text style={styles.tripMeta}>
                  {trip.dates} • ₹{trip.budgetPerDay}/day
                </Text>
              </View>
              <View
                style={[
                  styles.offlineBadge,
                  { backgroundColor: trip.isOfflineSaved ? Colors.primaryLight : '#F1F5F9' },
                ]}
              >
                <Ionicons
                  name={trip.isOfflineSaved ? 'cloud-done-outline' : 'cloud-download-outline'}
                  size={13}
                  color={trip.isOfflineSaved ? Colors.primary : Colors.textMuted}
                />
                <Text
                  style={[
                    styles.offlineText,
                    { color: trip.isOfflineSaved ? Colors.primary : Colors.textMuted },
                  ]}
                >
                  {trip.isOfflineSaved ? 'Offline Ready' : 'Online Only'}
                </Text>
              </View>
            </View>

            <View style={styles.checklist}>
              {trip.checklist.map((item) => (
                <TouchableOpacity
                  key={item.id}
                  style={styles.checkRow}
                  onPress={() => toggleChecklist(trip.id, item.id)}
                >
                  <Ionicons
                    name={item.done ? 'checkbox' : 'square-outline'}
                    size={18}
                    color={item.done ? Colors.primary : Colors.textMuted}
                  />
                  <Text style={[styles.checkLabel, item.done && styles.checkDone]}>
                    {item.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        ))}
      </ScrollView>

      <ExperienceCreatorModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        onSubmit={handleAddReport}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  scrollContent: { padding: 16, paddingBottom: 30 },
  ctaCard: {
    backgroundColor: Colors.primary,
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  ctaLeft: { flex: 1, paddingRight: 10 },
  ctaTitle: { fontSize: 16, fontWeight: '700', color: '#FFFFFF', marginBottom: 3 },
  ctaSub: { fontSize: 12, color: '#CCFBF1' },
  section: { marginBottom: 16 },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: Colors.text, marginBottom: 10 },
  reportCard: {
    backgroundColor: Colors.card,
    borderRadius: 12,
    padding: 12,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  reportCity: { fontSize: 15, fontWeight: '700', color: Colors.text },
  reportMeta: { fontSize: 12, color: Colors.textMuted, marginVertical: 4 },
  reportScam: { fontSize: 12, color: Colors.danger, fontWeight: '600' },
  tripCard: {
    backgroundColor: Colors.card,
    borderRadius: 16,
    padding: 14,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  tripHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  tripCity: { fontSize: 16, fontWeight: '700', color: Colors.text },
  tripMeta: { fontSize: 12, color: Colors.textMuted, marginTop: 2 },
  offlineBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  offlineText: { fontSize: 11, fontWeight: '700' },
  checklist: { gap: 8, borderTopWidth: 1, borderTopColor: Colors.border, paddingTop: 10 },
  checkRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  checkLabel: { fontSize: 13, color: Colors.text, flex: 1 },
  checkDone: { textDecorationLine: 'line-through', color: Colors.textMuted },
});
