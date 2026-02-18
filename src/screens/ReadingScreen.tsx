import React, { useState, useEffect, useCallback } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity,
  ActivityIndicator, Modal, Pressable, Alert, Animated,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { Colors, Gradients } from '../theme/colors';
import { useUserStore } from '../store/useUserStore';
import { useReadingStore } from '../store/useReadingStore';
import { fetchChapter, BibleVerse } from '../services/bibleService';
import { getAIExplanation, AIExplanationResponse } from '../services/aiService';
import { TabParamList } from '../navigation/AppNavigator';

type Route = RouteProp<TabParamList, 'Read'>;

export default function ReadingScreen() {
  const navigation = useNavigation();
  const route = useRoute<Route>();
  const { isPremium, canUseAI, incrementAIUsage } = useUserStore();
  const { getTodayReading, markDayComplete, isDayComplete, currentDay,
    addBookmark, removeBookmark, isBookmarked } = useReadingStore();

  const planDay = route.params?.day ?? currentDay;
  const reading = useReadingStore((s) =>
    s.completedDays !== undefined ? getTodayReading() : getTodayReading()
  );

  const [chapterIdx, setChapterIdx] = useState(0);
  const [verses, setVerses] = useState<BibleVerse[]>([]);
  const [loading, setLoading] = useState(true);

  // AI state
  const [selectedVerse, setSelectedVerse] = useState<BibleVerse | null>(null);
  const [aiModalVisible, setAiModalVisible] = useState(false);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiResult, setAiResult] = useState<AIExplanationResponse | null>(null);

  const passage = reading.passages[chapterIdx];

  useEffect(() => {
    loadChapter();
  }, [chapterIdx, planDay]);

  async function loadChapter() {
    if (!passage) return;
    setLoading(true);
    setVerses([]);
    try {
      const data = await fetchChapter(passage.bookId, passage.book, passage.chapter);
      setVerses(data);
    } finally {
      setLoading(false);
    }
  }

  async function handleVersePress(v: BibleVerse) {
    setSelectedVerse(v);
    setAiResult(null);
    setAiModalVisible(true);
  }

  async function fetchAIExplanation() {
    if (!selectedVerse) return;
    if (!canUseAI()) {
      Alert.alert(
        'Daily AI Limit Reached',
        'Free accounts get 3 AI explanations per day. Upgrade to Premium for unlimited explanations!',
        [
          { text: 'Upgrade', onPress: () => (navigation as any).navigate('Premium') },
          { text: 'Later', style: 'cancel' },
        ]
      );
      return;
    }

    setAiLoading(true);
    try {
      incrementAIUsage();
      const result = await getAIExplanation(
        {
          book: selectedVerse.book,
          chapter: selectedVerse.chapter,
          verse: selectedVerse.verse,
          verseText: selectedVerse.text,
        },
        isPremium
      );
      setAiResult(result);
    } finally {
      setAiLoading(false);
    }
  }

  function handleMarkComplete() {
    markDayComplete(planDay);
    Alert.alert(
      '🎉 Day Complete!',
      `You finished Day ${planDay} of 365! Keep your streak going tomorrow.`,
      [{ text: 'Awesome!' }]
    );
  }

  const bookmarked = selectedVerse
    ? isBookmarked(selectedVerse.book, selectedVerse.chapter, selectedVerse.verse)
    : false;

  function toggleBookmark() {
    if (!selectedVerse) return;
    if (bookmarked) {
      removeBookmark(selectedVerse.book, selectedVerse.chapter, selectedVerse.verse);
    } else {
      addBookmark({
        book: selectedVerse.book,
        chapter: selectedVerse.chapter,
        verse: selectedVerse.verse,
        text: selectedVerse.text,
      });
    }
  }

  const allChaptersDone = reading.passages.length > 0;
  const dayComplete = isDayComplete(planDay);

  return (
    <View style={styles.root}>
      <StatusBar style="light" />

      {/* Header */}
      <LinearGradient colors={Gradients.header} style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={22} color={Colors.textPrimary} />
        </TouchableOpacity>
        <View style={styles.headerCenter}>
          <Text style={styles.headerDay}>Day {planDay} of 365</Text>
          <Text style={styles.headerTitle}>{reading.title}</Text>
        </View>
        <View style={styles.headerRight}>
          {dayComplete && <Ionicons name="checkmark-circle" size={24} color={Colors.success} />}
        </View>
      </LinearGradient>

      {/* Chapter tabs */}
      {reading.passages.length > 1 && (
        <View style={styles.chapterTabs}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {reading.passages.map((p, i) => (
              <TouchableOpacity
                key={i}
                onPress={() => setChapterIdx(i)}
                style={[styles.chapterTab, chapterIdx === i && styles.chapterTabActive]}
              >
                <Text style={[styles.chapterTabText, chapterIdx === i && styles.chapterTabTextActive]}>
                  {p.book.split(' ').map((w) => w[0]).join('')} {p.chapter}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
      )}

      {/* Verses */}
      {loading ? (
        <View style={styles.loadingCenter}>
          <ActivityIndicator size="large" color={Colors.primaryLight} />
          <Text style={styles.loadingText}>Loading Scripture...</Text>
        </View>
      ) : (
        <ScrollView style={styles.verseScroll} contentContainerStyle={styles.verseContent}>
          <Text style={styles.chapterHeading}>
            {passage?.book} {passage?.chapter}
          </Text>
          {verses.map((v) => (
            <TouchableOpacity
              key={v.verse}
              style={styles.verseRow}
              onPress={() => handleVersePress(v)}
              activeOpacity={0.7}
            >
              <Text style={styles.verseNum}>{v.verse}</Text>
              <Text style={styles.verseText}>{v.text}</Text>
            </TouchableOpacity>
          ))}

          <Text style={styles.tapHint}>
            <Ionicons name="sparkles" size={13} color={Colors.gold} /> Tap any verse for AI explanation
          </Text>

          {/* Mark complete */}
          {!dayComplete && (
            <TouchableOpacity onPress={handleMarkComplete} style={styles.completeBtn}>
              <LinearGradient colors={Gradients.success} style={styles.completeBtnGrad}>
                <Ionicons name="checkmark-circle" size={22} color="#fff" />
                <Text style={styles.completeBtnText}>Mark Day {planDay} Complete</Text>
              </LinearGradient>
            </TouchableOpacity>
          )}
          {dayComplete && (
            <View style={styles.doneBanner}>
              <Ionicons name="trophy" size={24} color={Colors.gold} />
              <Text style={styles.doneBannerText}>Day {planDay} completed! +30 XP</Text>
            </View>
          )}

          <View style={{ height: 40 }} />
        </ScrollView>
      )}

      {/* AI Explanation Modal */}
      <Modal
        visible={aiModalVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setAiModalVisible(false)}
      >
        <Pressable style={styles.modalOverlay} onPress={() => setAiModalVisible(false)}>
          <Pressable style={styles.modalSheet} onPress={(e) => e.stopPropagation()}>
            {/* Handle */}
            <View style={styles.modalHandle} />

            {/* Selected verse */}
            {selectedVerse && (
              <View style={styles.selectedVerseBox}>
                <Text style={styles.selectedVerseRef}>
                  {selectedVerse.book} {selectedVerse.chapter}:{selectedVerse.verse}
                </Text>
                <Text style={styles.selectedVerseText} numberOfLines={4}>
                  "{selectedVerse.text}"
                </Text>

                {/* Bookmark */}
                <TouchableOpacity onPress={toggleBookmark} style={styles.bookmarkBtn}>
                  <Ionicons
                    name={bookmarked ? 'bookmark' : 'bookmark-outline'}
                    size={20}
                    color={bookmarked ? Colors.gold : Colors.textMuted}
                  />
                  <Text style={[styles.bookmarkText, bookmarked && { color: Colors.gold }]}>
                    {bookmarked ? 'Bookmarked' : 'Bookmark'}
                  </Text>
                </TouchableOpacity>
              </View>
            )}

            {/* AI Explanation */}
            {!aiResult && !aiLoading && (
              <TouchableOpacity onPress={fetchAIExplanation} style={styles.aiBtn}>
                <LinearGradient colors={['#6B21A8', '#9333EA']} style={styles.aiBtnGrad}>
                  <Ionicons name="sparkles" size={18} color={Colors.gold} />
                  <Text style={styles.aiBtnText}>
                    {canUseAI() ? 'Explain with AI' : 'AI Limit Reached — Upgrade'}
                  </Text>
                </LinearGradient>
              </TouchableOpacity>
            )}

            {aiLoading && (
              <View style={styles.aiLoadingBox}>
                <ActivityIndicator color={Colors.primaryLight} size="small" />
                <Text style={styles.aiLoadingText}>AI is studying this verse...</Text>
              </View>
            )}

            {aiResult && (
              <View style={styles.aiResultBox}>
                <View style={styles.aiResultHeader}>
                  <Ionicons name="sparkles" size={16} color={Colors.gold} />
                  <Text style={styles.aiResultTitle}>AI Explanation</Text>
                  <View style={styles.aiThemeChip}>
                    <Text style={styles.aiThemeText}>{aiResult.keyTheme}</Text>
                  </View>
                </View>

                <Text style={styles.aiSummary}>{aiResult.summary}</Text>

                {aiResult.deepDive && (
                  <>
                    <View style={styles.aiDivider} />
                    <Text style={styles.aiDeepDiveLabel}>Deep Dive (Premium)</Text>
                    <Text style={styles.aiDeepDive}>{aiResult.deepDive}</Text>
                  </>
                )}

                {aiResult.historicalContext && (
                  <>
                    <View style={styles.aiDivider} />
                    <Text style={styles.aiDeepDiveLabel}>Historical Context</Text>
                    <Text style={styles.aiDeepDive}>{aiResult.historicalContext}</Text>
                  </>
                )}

                {!isPremium && (
                  <TouchableOpacity
                    style={styles.unlockDeepBtn}
                    onPress={() => {
                      setAiModalVisible(false);
                      (navigation as any).navigate('Premium');
                    }}
                  >
                    <Ionicons name="lock-open-outline" size={14} color={Colors.gold} />
                    <Text style={styles.unlockDeepText}>Unlock Deep Dive & Historical Context with Premium</Text>
                  </TouchableOpacity>
                )}
              </View>
            )}
          </Pressable>
        </Pressable>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.bgDeep },

  header: {
    paddingTop: 56, paddingBottom: 16, paddingHorizontal: 16,
    flexDirection: 'row', alignItems: 'center',
  },
  backBtn: { padding: 8, marginRight: 4 },
  headerCenter: { flex: 1 },
  headerDay: { fontSize: 12, color: Colors.textMuted, fontWeight: '600', marginBottom: 2 },
  headerTitle: { fontSize: 18, color: Colors.textPrimary, fontWeight: '800' },
  headerRight: { width: 40, alignItems: 'center' },

  chapterTabs: {
    backgroundColor: Colors.bgDark, paddingHorizontal: 16, paddingVertical: 10,
    borderBottomWidth: 1, borderColor: Colors.border,
  },
  chapterTab: {
    paddingHorizontal: 14, paddingVertical: 7, borderRadius: 20,
    marginRight: 8, backgroundColor: Colors.bgCard,
  },
  chapterTabActive: { backgroundColor: Colors.primary },
  chapterTabText: { color: Colors.textMuted, fontSize: 13, fontWeight: '600' },
  chapterTabTextActive: { color: '#fff' },

  loadingCenter: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12 },
  loadingText: { color: Colors.textSecondary, fontSize: 15 },

  verseScroll: { flex: 1 },
  verseContent: { paddingHorizontal: 20, paddingTop: 24, paddingBottom: 20 },

  chapterHeading: {
    fontSize: 24, fontWeight: '800', color: Colors.textPrimary,
    marginBottom: 20, textAlign: 'center',
  },

  verseRow: {
    flexDirection: 'row', alignItems: 'flex-start', marginBottom: 14,
    paddingVertical: 8, paddingHorizontal: 12, borderRadius: 10,
  },
  verseNum: {
    fontSize: 11, fontWeight: '800', color: Colors.gold,
    width: 26, marginTop: 3, marginRight: 8,
  },
  verseText: { flex: 1, fontSize: 16, color: Colors.textPrimary, lineHeight: 26 },

  tapHint: {
    textAlign: 'center', color: Colors.textMuted, fontSize: 12,
    marginVertical: 24, fontStyle: 'italic',
  },

  completeBtn: { marginBottom: 16 },
  completeBtnGrad: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    paddingVertical: 16, borderRadius: 16, gap: 10,
  },
  completeBtnText: { color: '#fff', fontSize: 16, fontWeight: '800' },

  doneBanner: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    gap: 10, backgroundColor: Colors.bgCard, borderRadius: 16,
    padding: 16, marginBottom: 16,
  },
  doneBannerText: { color: Colors.gold, fontWeight: '700', fontSize: 15 },

  // Modal
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.6)', justifyContent: 'flex-end' },
  modalSheet: {
    backgroundColor: Colors.bgCard, borderTopLeftRadius: 28, borderTopRightRadius: 28,
    padding: 24, maxHeight: '85%',
  },
  modalHandle: {
    width: 40, height: 4, backgroundColor: Colors.border,
    borderRadius: 2, alignSelf: 'center', marginBottom: 20,
  },

  selectedVerseBox: { marginBottom: 20 },
  selectedVerseRef: { color: Colors.gold, fontWeight: '700', fontSize: 13, marginBottom: 8 },
  selectedVerseText: {
    fontSize: 16, color: Colors.textPrimary, lineHeight: 24,
    fontStyle: 'italic', marginBottom: 12,
  },
  bookmarkBtn: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  bookmarkText: { color: Colors.textMuted, fontSize: 13, fontWeight: '600' },

  aiBtn: { marginBottom: 8 },
  aiBtnGrad: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    paddingVertical: 14, borderRadius: 14, gap: 8,
  },
  aiBtnText: { color: '#fff', fontWeight: '700', fontSize: 15 },

  aiLoadingBox: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    gap: 10, padding: 20,
  },
  aiLoadingText: { color: Colors.textSecondary, fontSize: 14 },

  aiResultBox: { borderTopWidth: 1, borderColor: Colors.border, paddingTop: 16 },
  aiResultHeader: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 12 },
  aiResultTitle: { color: Colors.textPrimary, fontWeight: '700', fontSize: 14, flex: 1 },
  aiThemeChip: {
    backgroundColor: Colors.primaryDark, paddingHorizontal: 10, paddingVertical: 4,
    borderRadius: 12,
  },
  aiThemeText: { color: Colors.primaryLight, fontSize: 11, fontWeight: '700' },

  aiSummary: { fontSize: 15, color: Colors.textPrimary, lineHeight: 24, marginBottom: 8 },

  aiDivider: { height: 1, backgroundColor: Colors.border, marginVertical: 14 },
  aiDeepDiveLabel: { color: Colors.gold, fontSize: 12, fontWeight: '700', marginBottom: 8 },
  aiDeepDive: { fontSize: 14, color: Colors.textSecondary, lineHeight: 22 },

  unlockDeepBtn: {
    flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 16,
    backgroundColor: Colors.bgDeep, padding: 12, borderRadius: 12,
  },
  unlockDeepText: { color: Colors.textMuted, fontSize: 12, flex: 1 },
});
