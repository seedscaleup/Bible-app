import React, { useState } from 'react';
import {
  View, Text, StyleSheet, FlatList, TouchableOpacity,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { Colors, Gradients } from '../theme/colors';
import { useReadingStore } from '../store/useReadingStore';
import { READING_PLAN } from '../data/readingPlan';

const { width } = Dimensions.get('window');
const CELL_SIZE = (width - 48 - 42) / 7; // 7 columns

type Filter = 'all' | 'done' | 'upcoming';

export default function PlanScreen() {
  const navigation = useNavigation();
  const { isDayComplete, currentDay, getProgress } = useReadingStore();
  const [filter, setFilter] = useState<Filter>('all');

  const progress = getProgress();
  const completedCount = Math.round(progress * 365);

  const filteredDays = READING_PLAN.filter((r) => {
    if (filter === 'done') return isDayComplete(r.day);
    if (filter === 'upcoming') return !isDayComplete(r.day) && r.day >= currentDay;
    return true;
  });

  function DayCell({ day }: { day: number }) {
    const done = isDayComplete(day);
    const isCurrent = day === currentDay;
    const isPast = day < currentDay && !done;

    let bg = Colors.bgCard;
    if (done) bg = Colors.success;
    else if (isCurrent) bg = Colors.primary;
    else if (isPast) bg = Colors.danger + '44';

    return (
      <TouchableOpacity
        onPress={() => (navigation as any).navigate('Read', { day })}
        style={[styles.dayCell, { backgroundColor: bg, width: CELL_SIZE, height: CELL_SIZE }]}
      >
        {done ? (
          <Ionicons name="checkmark" size={12} color="#fff" />
        ) : (
          <Text style={[styles.dayCellText, isCurrent && { color: '#fff', fontWeight: '800' }]}>
            {day}
          </Text>
        )}
      </TouchableOpacity>
    );
  }

  return (
    <View style={styles.root}>
      <StatusBar style="light" />

      {/* Header */}
      <LinearGradient colors={Gradients.header} style={styles.header}>
        <Text style={styles.headerTitle}>365-Day Bible Plan</Text>
        <Text style={styles.headerSub}>Read the entire Bible in one year</Text>

        {/* Progress */}
        <View style={styles.progressBox}>
          <View style={styles.progressRow}>
            <Text style={styles.progressLabel}>{completedCount} of 365 days complete</Text>
            <Text style={styles.progressPct}>{Math.round(progress * 100)}%</Text>
          </View>
          <View style={styles.progressBg}>
            <View style={[styles.progressFill, { width: `${Math.round(progress * 100)}%` as any }]} />
          </View>
        </View>
      </LinearGradient>

      {/* Grid legend */}
      <View style={styles.legend}>
        <LegendItem color={Colors.success} label="Complete" />
        <LegendItem color={Colors.primary} label="Today" />
        <LegendItem color={Colors.bgCard} label="Upcoming" />
        <LegendItem color={Colors.danger + '44'} label="Missed" />
      </View>

      {/* Filter tabs */}
      <View style={styles.filterRow}>
        {(['all', 'done', 'upcoming'] as Filter[]).map((f) => (
          <TouchableOpacity
            key={f}
            onPress={() => setFilter(f)}
            style={[styles.filterTab, filter === f && styles.filterTabActive]}
          >
            <Text style={[styles.filterText, filter === f && styles.filterTextActive]}>
              {f === 'all' ? 'All Days' : f === 'done' ? 'Completed' : 'Upcoming'}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Calendar grid (all) or list (filtered) */}
      {filter === 'all' ? (
        <FlatList
          data={READING_PLAN}
          keyExtractor={(r) => String(r.day)}
          numColumns={7}
          contentContainerStyle={styles.grid}
          renderItem={({ item }) => <DayCell day={item.day} />}
          showsVerticalScrollIndicator={false}
          ListHeaderComponent={
            <View style={styles.weekRow}>
              {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => (
                <Text key={i} style={[styles.weekLabel, { width: CELL_SIZE }]}>{d}</Text>
              ))}
            </View>
          }
        />
      ) : (
        <FlatList
          data={filteredDays}
          keyExtractor={(r) => String(r.day)}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <TouchableOpacity
              onPress={() => (navigation as any).navigate('Read', { day: item.day })}
              style={styles.listItem}
            >
              <View style={[styles.listDayChip,
                isDayComplete(item.day) ? { backgroundColor: Colors.success } :
                item.day === currentDay ? { backgroundColor: Colors.primary } :
                { backgroundColor: Colors.bgCard }
              ]}>
                <Text style={styles.listDayNum}>{item.day}</Text>
              </View>
              <View style={styles.listItemContent}>
                <Text style={styles.listItemTitle}>{item.title}</Text>
                <Text style={styles.listItemChapters}>
                  {item.passages.length} chapter{item.passages.length !== 1 ? 's' : ''}
                </Text>
              </View>
              {isDayComplete(item.day) ? (
                <Ionicons name="checkmark-circle" size={22} color={Colors.success} />
              ) : (
                <Ionicons name="chevron-forward" size={18} color={Colors.textMuted} />
              )}
            </TouchableOpacity>
          )}
        />
      )}
    </View>
  );
}

function LegendItem({ color, label }: { color: string; label: string }) {
  return (
    <View style={styles.legendItem}>
      <View style={[styles.legendDot, { backgroundColor: color }]} />
      <Text style={styles.legendLabel}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.bgDeep },

  header: { paddingTop: 56, paddingHorizontal: 20, paddingBottom: 24 },
  headerTitle: { fontSize: 24, fontWeight: '800', color: Colors.textPrimary, marginBottom: 4 },
  headerSub: { fontSize: 14, color: Colors.textMuted, marginBottom: 20 },

  progressBox: { gap: 8 },
  progressRow: { flexDirection: 'row', justifyContent: 'space-between' },
  progressLabel: { color: Colors.textSecondary, fontSize: 13, fontWeight: '500' },
  progressPct: { color: Colors.primaryLight, fontWeight: '700', fontSize: 13 },
  progressBg: { height: 8, backgroundColor: Colors.border, borderRadius: 4 },
  progressFill: { height: 8, backgroundColor: Colors.primaryLight, borderRadius: 4 },

  legend: {
    flexDirection: 'row', paddingHorizontal: 20, paddingVertical: 12,
    gap: 16, borderBottomWidth: 1, borderColor: Colors.border,
  },
  legendItem: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  legendDot: { width: 10, height: 10, borderRadius: 5 },
  legendLabel: { color: Colors.textMuted, fontSize: 11, fontWeight: '500' },

  filterRow: {
    flexDirection: 'row', paddingHorizontal: 20, paddingVertical: 12, gap: 8,
    borderBottomWidth: 1, borderColor: Colors.border,
  },
  filterTab: {
    paddingHorizontal: 14, paddingVertical: 7, borderRadius: 20,
    backgroundColor: Colors.bgCard,
  },
  filterTabActive: { backgroundColor: Colors.primary },
  filterText: { color: Colors.textMuted, fontSize: 13, fontWeight: '600' },
  filterTextActive: { color: '#fff' },

  weekRow: { flexDirection: 'row', paddingHorizontal: 20, paddingTop: 12, paddingBottom: 4 },
  weekLabel: { textAlign: 'center', color: Colors.textMuted, fontSize: 11, fontWeight: '600' },

  grid: { paddingHorizontal: 20, paddingBottom: 24 },
  dayCell: {
    borderRadius: 6, margin: 3, alignItems: 'center', justifyContent: 'center',
  },
  dayCellText: { fontSize: 10, color: Colors.textMuted, fontWeight: '600' },

  listContent: { paddingHorizontal: 20, paddingTop: 8, paddingBottom: 24 },
  listItem: {
    flexDirection: 'row', alignItems: 'center', gap: 14,
    paddingVertical: 14, borderBottomWidth: 1, borderColor: Colors.border,
  },
  listDayChip: {
    width: 44, height: 44, borderRadius: 12, alignItems: 'center', justifyContent: 'center',
  },
  listDayNum: { color: '#fff', fontWeight: '800', fontSize: 15 },
  listItemContent: { flex: 1 },
  listItemTitle: { color: Colors.textPrimary, fontSize: 15, fontWeight: '600', marginBottom: 2 },
  listItemChapters: { color: Colors.textMuted, fontSize: 12 },
});
