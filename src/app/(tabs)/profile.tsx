import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Colors } from '../../constants/theme';
import { MOCK_PROFILE } from '../../data/mockProfile';

export default function ProfileScreen() {
  const [activeTab, setActiveTab] = useState<'albums' | 'guides'>('albums');
  const user = MOCK_PROFILE;

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      {/* Profile Header */}
      <View style={styles.headerCard}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{user.name[0]}</Text>
        </View>
        <View style={styles.nameRow}>
          <Text style={styles.name}>{user.name}</Text>
          {user.isLocalExpert && (
            <View style={styles.expertBadge}>
              <Ionicons name="ribbon" size={12} color="#B45309" />
              <Text style={styles.expertText}>Local Expert</Text>
            </View>
          )}
        </View>
        <Text style={styles.handle}>{user.handle}</Text>
        <Text style={styles.bio}>{user.bio}</Text>

        {/* Badges */}
        <View style={styles.badgeRow}>
          {user.badges.map((badge) => (
            <View key={badge} style={styles.badgeChip}>
              <Text style={styles.badgeChipText}>{badge}</Text>
            </View>
          ))}
        </View>

        {/* Stats */}
        <View style={styles.statsRow}>
          <View style={styles.statBox}>
            <Text style={styles.statNum}>{user.stats.citiesExplored}</Text>
            <Text style={styles.statLabel}>Cities</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statBox}>
            <Text style={styles.statNum}>{user.stats.tripsLogged}</Text>
            <Text style={styles.statLabel}>Reports</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statBox}>
            <Text style={styles.statNum}>{user.stats.helpfulVotes}</Text>
            <Text style={styles.statLabel}>Helpful</Text>
          </View>
        </View>
      </View>

      {/* Segment Switcher */}
      <View style={styles.switcher}>
        <TouchableOpacity
          style={[styles.switchBtn, activeTab === 'albums' && styles.switchBtnActive]}
          onPress={() => setActiveTab('albums')}
        >
          <Text style={[styles.switchText, activeTab === 'albums' && styles.switchTextActive]}>
            Top 20 Albums ({user.albums.length})
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.switchBtn, activeTab === 'guides' && styles.switchBtnActive]}
          onPress={() => setActiveTab('guides')}
        >
          <Text style={[styles.switchText, activeTab === 'guides' && styles.switchTextActive]}>
            My Guides ({user.guides.length})
          </Text>
        </TouchableOpacity>
      </View>

      {/* Top 20 Highlight Albums */}
      {activeTab === 'albums' ? (
        <View>
          {user.albums.map((album) => (
            <TouchableOpacity
              key={album.id}
              style={styles.albumCard}
              activeOpacity={0.85}
              onPress={() =>
                Alert.alert(
                  `${album.city} Highlights`,
                  `Sub-locations: ${album.subLocations.join(', ')}\nPhotos: ${album.photoCount}/20`
                )
              }
            >
              <View style={[styles.albumThumb, { backgroundColor: album.coverColor }]}>
                <Ionicons name="images-outline" size={24} color="#FFFFFF" />
                <Text style={styles.photoCount}>{album.photoCount}/20</Text>
              </View>
              <View style={styles.albumInfo}>
                <Text style={styles.albumCity}>{album.city}</Text>
                <Text style={styles.albumSubs}>{album.subLocations.join(' • ')}</Text>
                <Text style={styles.albumDate}>Visited {album.dateVisited}</Text>
              </View>
              <Ionicons name="chevron-forward" size={18} color={Colors.textMuted} />
            </TouchableOpacity>
          ))}
        </View>
      ) : (
        <View>
          {user.guides.map((guide) => (
            <View key={guide.id} style={styles.guideCard}>
              <View style={styles.guideTop}>
                <Text style={styles.guideCity}>{guide.city}</Text>
                <Text style={styles.guideDate}>{guide.date}</Text>
              </View>
              <Text style={styles.guideTitle}>{guide.title}</Text>
              <View style={styles.guideFooter}>
                <Ionicons name="arrow-up-circle" size={15} color={Colors.primary} />
                <Text style={styles.guideVotes}>{guide.helpfulVotes} travelers found this helpful</Text>
              </View>
            </View>
          ))}
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  content: { padding: 16, paddingBottom: 32 },
  headerCard: {
    backgroundColor: Colors.card,
    borderRadius: 16,
    padding: 18,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
    marginBottom: 16,
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  avatarText: { fontSize: 26, fontWeight: '700', color: '#FFFFFF' },
  nameRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  name: { fontSize: 20, fontWeight: '700', color: Colors.text },
  expertBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    backgroundColor: '#FEF3C7',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 12,
  },
  expertText: { fontSize: 11, fontWeight: '700', color: '#B45309' },
  handle: { fontSize: 13, color: Colors.textMuted, marginTop: 2 },
  bio: { fontSize: 13, color: Colors.text, textAlign: 'center', marginTop: 8, lineHeight: 19 },
  badgeRow: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 6, marginTop: 12 },
  badgeChip: {
    backgroundColor: Colors.primaryLight,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 14,
  },
  badgeChipText: { fontSize: 11, fontWeight: '600', color: Colors.primary },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    width: '100%',
    marginTop: 16,
    paddingTop: 14,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  statBox: { alignItems: 'center', flex: 1 },
  statNum: { fontSize: 18, fontWeight: '700', color: Colors.text },
  statLabel: { fontSize: 11, color: Colors.textMuted, marginTop: 2 },
  statDivider: { width: 1, height: 28, backgroundColor: Colors.border },
  switcher: {
    flexDirection: 'row',
    backgroundColor: '#E2E8F0',
    borderRadius: 12,
    padding: 4,
    marginBottom: 14,
  },
  switchBtn: { flex: 1, paddingVertical: 8, borderRadius: 10, alignItems: 'center' },
  switchBtnActive: { backgroundColor: Colors.card },
  switchText: { fontSize: 13, fontWeight: '600', color: Colors.textMuted },
  switchTextActive: { color: Colors.primary, fontWeight: '700' },
  albumCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.card,
    borderRadius: 14,
    padding: 12,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: Colors.border,
    gap: 12,
  },
  albumThumb: {
    width: 60,
    height: 60,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  photoCount: { fontSize: 10, fontWeight: '700', color: '#FFFFFF', marginTop: 2 },
  albumInfo: { flex: 1 },
  albumCity: { fontSize: 16, fontWeight: '700', color: Colors.text },
  albumSubs: { fontSize: 12, color: Colors.textMuted, marginTop: 2 },
  albumDate: { fontSize: 11, color: Colors.primary, fontWeight: '600', marginTop: 4 },
  guideCard: {
    backgroundColor: Colors.card,
    borderRadius: 14,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  guideTop: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 },
  guideCity: { fontSize: 12, fontWeight: '700', color: Colors.primary },
  guideDate: { fontSize: 11, color: Colors.textMuted },
  guideTitle: { fontSize: 14, fontWeight: '700', color: Colors.text, marginBottom: 8 },
  guideFooter: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  guideVotes: { fontSize: 12, color: Colors.textMuted, fontWeight: '600' },
});
