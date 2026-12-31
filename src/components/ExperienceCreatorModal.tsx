import { useState } from 'react';
import {
  Modal,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../constants/theme';
import { ExperienceReport } from '../types/trip';

interface Props {
  visible: boolean;
  onClose: () => void;
  onSubmit: (report: ExperienceReport) => void;
}

export function ExperienceCreatorModal({ visible, onClose, onSubmit }: Props) {
  const [city, setCity] = useState('');
  const [bestSeason, setBestSeason] = useState('');
  const [regularCost, setRegularCost] = useState('');
  const [peakCost, setPeakCost] = useState('');
  const [foodAndStay, setFoodAndStay] = useState('');
  const [problemOrScam, setProblemOrScam] = useState('');

  const handleSave = () => {
    if (!city.trim() || !problemOrScam.trim()) {
      Alert.alert('Missing Info', 'City and Problem/Scam section are mandatory.');
      return;
    }

    onSubmit({
      id: Date.now().toString(),
      city: city.trim(),
      bestSeason: bestSeason.trim() || 'Not specified',
      regularCost: regularCost.trim() || '0',
      peakCost: peakCost.trim() || '0',
      foodAndStay: foodAndStay.trim() || 'Not specified',
      problemOrScam: problemOrScam.trim(),
    });

    setCity('');
    setBestSeason('');
    setRegularCost('');
    setPeakCost('');
    setFoodAndStay('');
    setProblemOrScam('');
    onClose();
  };

  return (
    <Modal visible={visible} animationType="slide" presentationStyle="pageSheet">
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Log 4-Part Experience</Text>
          <TouchableOpacity onPress={onClose}>
            <Ionicons name="close" size={24} color={Colors.text} />
          </TouchableOpacity>
        </View>

        <ScrollView contentContainerStyle={styles.form} showsVerticalScrollIndicator={false}>
          <Text style={styles.label}>City / Destination *</Text>
          <TextInput
            style={styles.input}
            placeholder="e.g., Shimla, Ujjain"
            placeholderTextColor={Colors.textMuted}
            value={city}
            onChangeText={setCity}
          />

          <Text style={styles.label}>1. Best Season & Weather Reality</Text>
          <TextInput
            style={styles.input}
            placeholder="e.g., Oct–Nov best; avoid July landslides"
            placeholderTextColor={Colors.textMuted}
            value={bestSeason}
            onChangeText={setBestSeason}
          />

          <Text style={styles.label}>2. Actual Daily Cost (Regular vs Peak ₹)</Text>
          <View style={styles.row}>
            <TextInput
              style={[styles.input, styles.halfInput]}
              placeholder="Regular (₹1200)"
              placeholderTextColor={Colors.textMuted}
              keyboardType="numeric"
              value={regularCost}
              onChangeText={setRegularCost}
            />
            <TextInput
              style={[styles.input, styles.halfInput]}
              placeholder="Peak (₹2500)"
              placeholderTextColor={Colors.textMuted}
              keyboardType="numeric"
              value={peakCost}
              onChangeText={setPeakCost}
            />
          </View>

          <Text style={styles.label}>3. Top Hygienic Food & Budget Stay</Text>
          <TextInput
            style={[styles.input, styles.multiline]}
            placeholder="Hostel name, per-night rate & clean eatery spot..."
            placeholderTextColor={Colors.textMuted}
            multiline
            value={foodAndStay}
            onChangeText={setFoodAndStay}
          />

          <Text style={[styles.label, { color: Colors.danger }]}>
            4. Biggest Problem / Scam Faced * (Mandatory)
          </Text>
          <TextInput
            style={[styles.input, styles.multiline, { borderColor: '#FCA5A5' }]}
            placeholder="Overpriced autos, fake darshan touts, night safety notes..."
            placeholderTextColor={Colors.textMuted}
            multiline
            value={problemOrScam}
            onChangeText={setProblemOrScam}
          />

          <TouchableOpacity style={styles.submitBtn} onPress={handleSave}>
            <Text style={styles.submitText}>Publish Experience Card</Text>
          </TouchableOpacity>
        </ScrollView>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    backgroundColor: Colors.card,
    borderBottomWidth: 1,
    borderColor: Colors.border,
  },
  headerTitle: { fontSize: 18, fontWeight: '700', color: Colors.text },
  form: { padding: 16, paddingBottom: 40 },
  label: { fontSize: 13, fontWeight: '700', color: Colors.text, marginBottom: 6, marginTop: 12 },
  input: {
    backgroundColor: Colors.card,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    color: Colors.text,
  },
  row: { flexDirection: 'row', gap: 10 },
  halfInput: { flex: 1 },
  multiline: { minHeight: 80, textAlignVertical: 'top' },
  submitBtn: {
    backgroundColor: Colors.primary,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 22,
  },
  submitText: { color: '#FFFFFF', fontSize: 15, fontWeight: '700' },
});
