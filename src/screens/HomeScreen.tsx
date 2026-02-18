import React, { useEffect } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import { Colors, Gradients } from '../theme/colors';
import { useUserStore } from '../store/useUserStore';
import { useReadingStore } from '../store/useReadingStore';
import { TabParamList } from '../navigation/AppNavigator';

type Nav = BottomTabNavigationProp<TabParamList>;

const MOTIVATIONAL = [
  { quote: '"Your word is a lamp to my feet and a light to my path."', ref: 'Psalm 119:105' },
  { quote: '"Do not let this Book of the Law depart from your mouth."', ref: 'Joshua 1:8' },
  { quote: '"Faith comes from hearing the message, and the message is heard through the word of Christ."', ref: 'Romans 10:17' },
  { quote: '"All Scripture is God-breathed and is useful for teaching, rebuking, correcting and training in righteousness."', ref: '2 Timothy 3:16' },
  { quote: '"Blessed is the one who does not walk in step with the wicked... but whose delight is in the law of the LORD."', ref: 'Psalm 1:1-2' },
];

function getDailyVerse() {
  const day = Math.floor(Date.now() / 86400000);
  return MOTIVATIONAL[day % MOTIVATIONAL.length];
}

function StreakFlame({ count }: { count: number }) {
  return (
    <LinearGradient colors={Gradients.streak} style={styles.streakBadge}>
      <Text style={styles.streakFlame}>🔥</Text>
      <Text style={styles.streakCount}>{count}</Text>
      <Text style={styles.streakLabel}>day streak</Text>
    </LinearGradient>
  );
}

export default function HomeScreen() {
  const navigation = useNavigation<Nav>();
  const { name, currentStreak, isPremium, checkAndUpdateStreak, loadFromStorage } = useUserStore();
  const { loadFromStorage: loadReading, getTodayReading, getProgress, isDayComplete, currentDay } = useReadingStore();

  useEffect(() => {
    loadFromStorage();
    loadReading();
    checkAndUpdateStreak();
  }, []);

  const todayReading = getTodayReading();
  const progress = getProgress();
  const todayDone = isDayComplete(currentDay);
  const dailyVerse = getDailyVerse();

  const greeting = () => {
    const h = new Date().getHours();
    if (h < 12) return 'Good morning';
    if (h < 17) return 'Good afternoon';
    return 'Good evening';
  };

  return (
    <View style={styles.root}>
      <StatusBar style="light" />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>

        {/* Header */}
        <LinearGradient colors={Gradients.hero} style={styles.header}>
          <View style={styles.headerTop}>
            <View>
              <Text style={styles.greeting}>{greeting()},</Text>
              <Text style={styles.userName}>{name || 'Friend'} 👋</Text>
            </View>
            {isPremium && (
              <View style={styles.premiumBadge}>
                <Ionicons name="star" size={14} color={Colors.gold} />
                <Text style={styles.premiumBadgeText}>Premium</Text>
              </View>
            )}
          </View>

          {/* Streak row */}
          <View style={styles.streakRow}>
            <StreakFlame count={currentStreak} />
            <View style={styles.progressCard}>
              <Text style={styles.progressLabel}>Year Progress</Text>
              <View style={styles.progressBarBg}>
                <View style={[styles.progressBarFill, { width: `${Math.round(progress * 100)}%` as any }]} />
              </View>
              <Text style={styles.progressPct}>{Math.round(progress * 100)}% complete</Text>
            </View>
          </View>
        </LinearGradient>

        {/* Today's Reading Card */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>TODAY'S READING — DAY {currentDay}</Text>
          <TouchableOpacity
            onPress={() => navigation.navigate('Read', { day: currentDay })}
            activeOpacity={0.85}
          >
            <LinearGradient colors={Gradients.card} style={styles.todayCard}>
              <View style={styles.todayCardTop}>
                <View>
                  <Text style={styles.todayTitle}>{todayReading.title}</Text>
                  <Text style={styles.todayChapters}>
                    {todayReading.passages.length} {todayReading.passages.length === 1 ? 'chapter' : 'chapters'}
                  </Text>
                </View>
                {todayDone ? (
                  <View style={styles.doneChip}>
                    <Ionicons name="checkmark-circle" size={20} color={Colors.success} />
                    <Text style={styles.doneText}>Done!</Text>
                  </View>
                ) : (
                  <View style={styles.readChip}>
                    <Text style={styles.readChipText}>Read now</Text>
                    <Ionicons name="arrow-forward" size={16} color={Colors.gold} />
                  </View>
                )}
              </View>

              {/* Chapters pills */}
              <View style={styles.chaptersRow}>
                {todayReading.passages.map((p, i) => (
                  <View key={i} style={[styles.chapterPill, todayDone && styles.chapterPillDone]}>
                    <Text style={styles.chapterPillText}>
                      {p.book.split(' ').map((w) => w[0]).join('')} {p.chapter}
                    </Text>
                  </View>
                ))}
              </View>

              {/* Duolingo-style XP bar */}
              <View style={styles.xpBar}>
                <Ionicons name="flash" size={14} color={Colors.gold} />
                <Text style={styles.xpText}>
                  {todayDone ? '+30 XP earned!' : '+30 XP to earn today'}
                </Text>
              </View>
            </LinearGradient>
          </TouchableOpacity>
        </View>

        {/* Verse of the Day */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>VERSE OF THE DAY</Text>
          <LinearGradient colors={['#2D1055', '#4C0D8F']} style={styles.verseCard}>
            <Ionicons name="book-outline" size={22} color={Colors.gold} style={{ marginBottom: 10 }} />
            <Text style={styles.verseText}>{dailyVerse.quote}</Text>
            <Text style={styles.verseRef}>— {dailyVerse.ref}</Text>
          </LinearGradient>
        </View>

        {/* Stats row */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>YOUR STATS</Text>
          <View style={styles.statsRow}>
            <StatCard icon="flame" value={currentStreak} label="Current streak" />
            <StatCard icon="calendar" value={Math.round(progress * 365)} label="Days read" />
            <StatCard icon="trophy" value={Math.round(progress * 100)} label="% done" suffix="%" />
          </View>
        </View>

        {/* Upgrade CTA */}
        {!isPremium && (
          <View style={styles.section}>
            <TouchableOpacity
              activeOpacity={0.85}
              onPress={() => (navigation as any).navigate('Premium')}
            >
              <LinearGradient colors={Gradients.premium} style={styles.upgradeBanner}>
                <View>
                  <Text style={styles.upgradeTitle}>Go Premium — No Ads</Text>
                  <Text style={styles.upgradeSubtitle}>Unlimited AI explanations · Deep verse insights</Text>
                </View>
                <Ionicons name="star" size={28} color="#fff" />
              </LinearGradient>
            </TouchableOpacity>
          </View>
        )}

        <View style={{ height: 20 }} />
      </ScrollView>
    </View>
  );
}

function StatCard({ icon, value, label, suffix = '' }: {
  icon: keyof typeof Ionicons.glyphMap; value: number; label: string; suffix?: string;
}) {
  return (
    <LinearGradient colors={Gradients.card} style={styles.statCard}>
      <Ionicons name={icon} size={20} color={Colors.gold} />
      <Text style={styles.statValue}>{value}{suffix}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.bgDeep },
  scroll: { paddingBottom: 24 },

  header: { paddingTop: 60, paddingHorizontal: 20, paddingBottom: 24 },
  headerTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20 },
  greeting: { fontSize: 15, color: Colors.textMuted, fontWeight: '500' },
  userName: { fontSize: 26, color: Colors.textPrimary, fontWeight: '800' },

  premiumBadge: {
    flexDirection: 'row', alignItems: 'center', gap: 4,
    backgroundColor: Colors.bgCard, paddingHorizontal: 10, paddingVertical: 5,
    borderRadius: 20, borderWidth: 1, borderColor: Colors.gold,
  },
  premiumBadgeText: { color: Colors.gold, fontSize: 12, fontWeight: '700' },

  streakRow: { flexDirection: 'row', gap: 12, alignItems: 'stretch' },

  streakBadge: {
    borderRadius: 16, padding: 16, alignItems: 'center', justifyContent: 'center',
    minWidth: 90,
  },
  streakFlame: { fontSize: 32 },
  streakCount: { fontSize: 28, fontWeight: '900', color: '#fff' },
  streakLabel: { fontSize: 11, color: 'rgba(255,255,255,0.8)', fontWeight: '600' },

  progressCard: {
    flex: 1, backgroundColor: Colors.bgCard, borderRadius: 16,
    padding: 16, justifyContent: 'center',
  },
  progressLabel: { color: Colors.textMuted, fontSize: 12, fontWeight: '600', marginBottom: 8 },
  progressBarBg: { height: 8, backgroundColor: Colors.border, borderRadius: 4, marginBottom: 6 },
  progressBarFill: { height: 8, backgroundColor: Colors.primaryLight, borderRadius: 4 },
  progressPct: { color: Colors.textSecondary, fontSize: 13, fontWeight: '600' },

  section: { paddingHorizontal: 20, marginTop: 24 },
  sectionLabel: {
    fontSize: 11, fontWeight: '700', color: Colors.textMuted,
    letterSpacing: 1.2, marginBottom: 10,
  },

  todayCard: { borderRadius: 20, padding: 20 },
  todayCardTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 },
  todayTitle: { fontSize: 20, fontWeight: '800', color: Colors.textPrimary, marginBottom: 4 },
  todayChapters: { fontSize: 13, color: Colors.textMuted },
  doneChip: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  doneText: { color: Colors.success, fontWeight: '700', fontSize: 14 },
  readChip: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  readChipText: { color: Colors.gold, fontWeight: '700', fontSize: 14 },

  chaptersRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginBottom: 14 },
  chapterPill: {
    backgroundColor: Colors.bgDeep, borderRadius: 8, paddingHorizontal: 10, paddingVertical: 5,
  },
  chapterPillDone: { backgroundColor: '#059669' },
  chapterPillText: { color: Colors.textSecondary, fontSize: 12, fontWeight: '600' },

  xpBar: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  xpText: { color: Colors.textMuted, fontSize: 12, fontWeight: '500' },

  verseCard: { borderRadius: 20, padding: 24, alignItems: 'center' },
  verseText: {
    fontSize: 16, color: Colors.textPrimary, fontStyle: 'italic',
    textAlign: 'center', lineHeight: 26, marginBottom: 12,
  },
  verseRef: { color: Colors.gold, fontWeight: '700', fontSize: 14 },

  statsRow: { flexDirection: 'row', gap: 10 },
  statCard: { flex: 1, borderRadius: 16, padding: 14, alignItems: 'center', gap: 6 },
  statValue: { fontSize: 22, fontWeight: '900', color: Colors.textPrimary },
  statLabel: { fontSize: 11, color: Colors.textMuted, textAlign: 'center', fontWeight: '500' },

  upgradeBanner: {
    borderRadius: 20, padding: 20,
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
  },
  upgradeTitle: { fontSize: 17, fontWeight: '800', color: '#fff', marginBottom: 4 },
  upgradeSubtitle: { fontSize: 13, color: 'rgba(255,255,255,0.85)' },
});
