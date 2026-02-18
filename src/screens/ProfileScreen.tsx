import React from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { Colors, Gradients } from '../theme/colors';
import { useUserStore } from '../store/useUserStore';
import { useReadingStore } from '../store/useReadingStore';

export default function ProfileScreen() {
  const navigation = useNavigation();
  const {
    name, isPremium, currentStreak, longestStreak, totalDaysRead,
    achievements, aiExplanationsTotal,
  } = useUserStore();
  const { getProgress, bookmarkedVerses } = useReadingStore();

  const progress = getProgress();
  const unlockedCount = achievements.filter((a) => a.unlockedAt).length;

  return (
    <View style={styles.root}>
      <StatusBar style="light" />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>

        {/* Header */}
        <LinearGradient colors={Gradients.hero} style={styles.header}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{(name || 'F')[0].toUpperCase()}</Text>
          </View>
          <Text style={styles.userName}>{name || 'Friend'}</Text>
          {isPremium ? (
            <View style={styles.premiumBadge}>
              <Ionicons name="star" size={13} color={Colors.gold} />
              <Text style={styles.premiumBadgeText}>Premium Member</Text>
            </View>
          ) : (
            <TouchableOpacity
              style={styles.upgradeBadge}
              onPress={() => (navigation as any).navigate('Premium')}
            >
              <Text style={styles.upgradeBadgeText}>Upgrade to Premium</Text>
            </TouchableOpacity>
          )}
        </LinearGradient>

        {/* Stats grid */}
        <View style={styles.statsGrid}>
          <StatCard label="Current Streak" value={`${currentStreak} 🔥`} />
          <StatCard label="Longest Streak" value={`${longestStreak} days`} />
          <StatCard label="Days Read" value={String(totalDaysRead)} />
          <StatCard label="Yearly Progress" value={`${Math.round(progress * 100)}%`} />
          <StatCard label="AI Explanations" value={String(aiExplanationsTotal)} />
          <StatCard label="Bookmarks" value={String(bookmarkedVerses.length)} />
        </View>

        {/* Year progress ring (simplified bar) */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>BIBLE COMPLETION</Text>
          <LinearGradient colors={Gradients.card} style={styles.progressCard}>
            <View style={styles.progressRow}>
              <Text style={styles.progressMain}>{Math.round(progress * 1189)}</Text>
              <Text style={styles.progressSub}> / 1,189 chapters</Text>
            </View>
            <View style={styles.progressBg}>
              <View style={[styles.progressFill, { width: `${Math.round(progress * 100)}%` as any }]} />
            </View>
            <Text style={styles.progressCaption}>
              {Math.round(progress * 365)} of 365 days complete
            </Text>
          </LinearGradient>
        </View>

        {/* Achievements */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>
            ACHIEVEMENTS — {unlockedCount}/{achievements.length} UNLOCKED
          </Text>
          <View style={styles.achievementsGrid}>
            {achievements.map((a) => (
              <View
                key={a.id}
                style={[styles.achievementCard, !a.unlockedAt && styles.achievementLocked]}
              >
                <Text style={[styles.achievementIcon, !a.unlockedAt && { opacity: 0.3 }]}>
                  {a.icon}
                </Text>
                <Text style={[styles.achievementTitle, !a.unlockedAt && styles.lockedText]}>
                  {a.title}
                </Text>
                <Text style={[styles.achievementDesc, !a.unlockedAt && styles.lockedText]}>
                  {a.description}
                </Text>
                {a.unlockedAt && (
                  <View style={styles.unlockedChip}>
                    <Ionicons name="checkmark" size={10} color={Colors.success} />
                    <Text style={styles.unlockedText}>Unlocked</Text>
                  </View>
                )}
              </View>
            ))}
          </View>
        </View>

        {/* Bookmarks */}
        {bookmarkedVerses.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionLabel}>BOOKMARKED VERSES</Text>
            {bookmarkedVerses.slice(0, 5).map((v, i) => (
              <LinearGradient key={i} colors={Gradients.card} style={styles.bookmarkCard}>
                <Text style={styles.bookmarkRef}>{v.book} {v.chapter}:{v.verse}</Text>
                <Text style={styles.bookmarkText} numberOfLines={3}>"{v.text}"</Text>
              </LinearGradient>
            ))}
            {bookmarkedVerses.length > 5 && (
              <Text style={styles.moreBookmarks}>+{bookmarkedVerses.length - 5} more bookmarks</Text>
            )}
          </View>
        )}

        <View style={{ height: 24 }} />
      </ScrollView>
    </View>
  );
}

function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <LinearGradient colors={Gradients.card} style={styles.statCard}>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.bgDeep },
  scroll: { paddingBottom: 24 },

  header: {
    paddingTop: 60, paddingBottom: 32, alignItems: 'center',
    paddingHorizontal: 20,
  },
  avatar: {
    width: 80, height: 80, borderRadius: 40, backgroundColor: Colors.primary,
    alignItems: 'center', justifyContent: 'center', marginBottom: 12,
    borderWidth: 3, borderColor: Colors.primaryLight,
  },
  avatarText: { fontSize: 32, color: '#fff', fontWeight: '800' },
  userName: { fontSize: 24, fontWeight: '800', color: Colors.textPrimary, marginBottom: 10 },

  premiumBadge: {
    flexDirection: 'row', alignItems: 'center', gap: 5,
    backgroundColor: Colors.bgCard, paddingHorizontal: 14, paddingVertical: 6,
    borderRadius: 20, borderWidth: 1, borderColor: Colors.gold,
  },
  premiumBadgeText: { color: Colors.gold, fontSize: 13, fontWeight: '700' },

  upgradeBadge: {
    backgroundColor: Colors.primary, paddingHorizontal: 16, paddingVertical: 8,
    borderRadius: 20,
  },
  upgradeBadgeText: { color: '#fff', fontWeight: '700', fontSize: 13 },

  statsGrid: {
    flexDirection: 'row', flexWrap: 'wrap',
    paddingHorizontal: 20, paddingTop: 24, gap: 10,
  },
  statCard: {
    borderRadius: 16, padding: 16, width: '47%',
    alignItems: 'center', gap: 4,
  },
  statValue: { fontSize: 20, fontWeight: '900', color: Colors.textPrimary },
  statLabel: { fontSize: 11, color: Colors.textMuted, textAlign: 'center', fontWeight: '500' },

  section: { paddingHorizontal: 20, marginTop: 28 },
  sectionLabel: {
    fontSize: 11, fontWeight: '700', color: Colors.textMuted,
    letterSpacing: 1.2, marginBottom: 12,
  },

  progressCard: { borderRadius: 20, padding: 20 },
  progressRow: { flexDirection: 'row', alignItems: 'baseline', marginBottom: 14 },
  progressMain: { fontSize: 36, fontWeight: '900', color: Colors.textPrimary },
  progressSub: { fontSize: 16, color: Colors.textMuted, fontWeight: '500' },
  progressBg: { height: 10, backgroundColor: Colors.border, borderRadius: 5, marginBottom: 10 },
  progressFill: { height: 10, backgroundColor: Colors.primaryLight, borderRadius: 5 },
  progressCaption: { color: Colors.textMuted, fontSize: 13 },

  achievementsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  achievementCard: {
    backgroundColor: Colors.bgCard, borderRadius: 16, padding: 14,
    width: '47%', alignItems: 'center', gap: 4,
  },
  achievementLocked: { opacity: 0.6 },
  achievementIcon: { fontSize: 28, marginBottom: 4 },
  achievementTitle: { color: Colors.textPrimary, fontWeight: '700', fontSize: 13, textAlign: 'center' },
  achievementDesc: { color: Colors.textMuted, fontSize: 11, textAlign: 'center', lineHeight: 15 },
  lockedText: { color: Colors.textMuted },
  unlockedChip: {
    flexDirection: 'row', alignItems: 'center', gap: 3,
    backgroundColor: Colors.bgDeep, paddingHorizontal: 8, paddingVertical: 3, borderRadius: 10,
    marginTop: 4,
  },
  unlockedText: { color: Colors.success, fontSize: 10, fontWeight: '700' },

  bookmarkCard: { borderRadius: 16, padding: 16, marginBottom: 10 },
  bookmarkRef: { color: Colors.gold, fontWeight: '700', fontSize: 12, marginBottom: 6 },
  bookmarkText: { color: Colors.textSecondary, fontSize: 14, lineHeight: 20, fontStyle: 'italic' },

  moreBookmarks: { color: Colors.textMuted, fontSize: 13, textAlign: 'center', marginTop: 8 },
});
