import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Colors } from '../../constants/theme';
import { MOCK_MAP_PINS } from '../../data/mockMapPins';
import { MapPin, PinCategory } from '../../types/mapPin';

const PIN_FILTERS: ('All' | PinCategory)[] = ['All', 'Food', 'Hostel', 'Transit', 'Caution'];

export default function MapScreen() {
  const [selected, setSelected] = useState<'All' | PinCategory>('All');
  const [activePin, setActivePin] = useState<MapPin>(MOCK_MAP_PINS[0]);

  const filteredPins =
    selected === 'All'
      ? MOCK_MAP_PINS
      : MOCK_MAP_PINS.filter((pin) => pin.category === selected);

  const getPinStyle = (category: PinCategory) => {
    switch (category) {
      case 'Food':
        return { icon: 'restaurant-outline' as const, color: '#0F766E', bg: '#CCFBF1' };
      case 'Hostel':
        return { icon: 'bed-outline' as const, color: '#2563EB', bg: '#DBEAFE' };
      case 'Transit':
        return { icon: 'bus-outline' as const, color: '#B45309', bg: '#FEF3C7' };
      case 'Caution':
        return { icon: 'warning-outline' as const, color: '#DC2626', bg: '#FEE2E2' };
    }
  };

  return (
    <View style={styles.container}>
      {/* Interactive Map Canvas Preview (Phase 3: Live Mapbox/Google Maps SDK) */}
      <View style={styles.mapCanvas}>
        <View style={styles.mapHeaderBadge}>
          <Ionicons name="location" size={14} color={Colors.primary} />
          <Text style={styles.mapHeaderText}>
            Selected: {activePin.name} ({activePin.city})
          </Text>
        </View>
        <Text style={styles.coordsText}>{activePin.coordinates}</Text>
        <Text style={styles.mapSubText}>
          {filteredPins.length} verified pins in current view • Offline tile ready
        </Text>
      </View>

      {/* Filter Chips */}
      <View style={styles.filterRow}>
        {PIN_FILTERS.map((cat) => {
          const isActive = selected === cat;
          return (
            <TouchableOpacity
              key={cat}
              style={[styles.chip, isActive && styles.chipActive]}
              onPress={() => setSelected(cat)}
            >
              <Text style={[styles.chipText, isActive && styles.chipTextActive]}>{cat}</Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Verified Pin Cards */}
      <FlatList
        data={filteredPins}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => {
          const meta = getPinStyle(item.category);
          const isSelected = activePin.id === item.id;
          return (
            <TouchableOpacity
              style={[styles.pinCard, isSelected && styles.pinCardActive]}
              onPress={() => setActivePin(item)}
              activeOpacity={0.85}
            >
              <View style={[styles.iconBox, { backgroundColor: meta.bg }]}>
                <Ionicons name={meta.icon} size={20} color={meta.color} />
              </View>
              <View style={styles.pinBody}>
                <View style={styles.pinTop}>
                  <Text style={styles.pinName}>{item.name}</Text>
                  <Text style={[styles.priceTag, { color: meta.color }]}>{item.priceTag}</Text>
                </View>
                <Text style={styles.pinCity}>
                  {item.city} • Verified by {item.verifiedBy} travelers
                </Text>
                <Text style={styles.pinNote}>{item.note}</Text>
              </View>
            </TouchableOpacity>
          );
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background, paddingHorizontal: 16, paddingTop: 12 },
  mapCanvas: {
    backgroundColor: '#E2E8F0',
    borderRadius: 16,
    padding: 18,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  mapHeaderBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: Colors.card,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    marginBottom: 8,
  },
  mapHeaderText: { fontSize: 12, fontWeight: '700', color: Colors.text },
  coordsText: { fontSize: 12, fontWeight: '600', color: Colors.primary, marginBottom: 4 },
  mapSubText: { fontSize: 11, color: Colors.textMuted },
  filterRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 12 },
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    backgroundColor: Colors.card,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  chipActive: { backgroundColor: Colors.primary, borderColor: Colors.primary },
  chipText: { fontSize: 12, fontWeight: '600', color: Colors.textMuted },
  chipTextActive: { color: '#FFFFFF' },
  listContent: { paddingBottom: 24 },
  pinCard: {
    flexDirection: 'row',
    backgroundColor: Colors.card,
    borderRadius: 14,
    padding: 12,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: Colors.border,
    gap: 12,
  },
  pinCardActive: { borderColor: Colors.primary, borderWidth: 1.5 },
  iconBox: {
    width: 42,
    height: 42,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pinBody: { flex: 1 },
  pinTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 6 },
  pinName: { fontSize: 14, fontWeight: '700', color: Colors.text, flex: 1 },
  priceTag: { fontSize: 12, fontWeight: '700' },
  pinCity: { fontSize: 11, color: Colors.textMuted, marginVertical: 3 },
  pinNote: { fontSize: 12, color: Colors.text, lineHeight: 17 },
});
