import React, { useState } from 'react';
import {
  View, Text, StyleSheet, TextInput, TouchableOpacity,
  KeyboardAvoidingView, Platform, Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Colors, Gradients } from '../theme/colors';
import { useUserStore } from '../store/useUserStore';
import { RootStackParamList } from '../navigation/AppNavigator';

type Props = NativeStackScreenProps<RootStackParamList, 'Onboarding'>;

const { height } = Dimensions.get('window');

const SLIDES = [
  {
    icon: '📖',
    title: 'Read the Bible in 365 Days',
    subtitle: 'A carefully crafted daily plan takes you through the entire Scripture in one year — just 3 chapters a day.',
  },
  {
    icon: '🔥',
    title: 'Build a Daily Streak',
    subtitle: 'Like Duolingo for Bible reading — maintain your streak, earn achievements, and grow in faith every single day.',
  },
  {
    icon: '✨',
    title: 'AI-Powered Explanations',
    subtitle: 'Tap any verse and get an instant, easy-to-understand explanation powered by advanced AI. Go deeper with Premium.',
  },
];

export default function OnboardingScreen({ navigation }: Props) {
  const [slide, setSlide] = useState(0);
  const [name, setName] = useState('');
  const [nameStep, setNameStep] = useState(false);
  const setUserName = useUserStore((s) => s.setName);

  const isLast = slide === SLIDES.length - 1;

  function handleNext() {
    if (!isLast) {
      setSlide(slide + 1);
    } else {
      setNameStep(true);
    }
  }

  function handleStart() {
    const trimmed = name.trim();
    setUserName(trimmed || 'Friend');
    navigation.replace('Main');
  }

  if (nameStep) {
    return (
      <LinearGradient colors={Gradients.hero} style={styles.container}>
        <StatusBar style="light" />
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          style={styles.nameContainer}
        >
          <Text style={styles.nameTitle}>What's your name?</Text>
          <Text style={styles.nameSubtitle}>
            We'll personalize your journey with God's Word.
          </Text>
          <TextInput
            style={styles.input}
            placeholder="Enter your name"
            placeholderTextColor={Colors.textMuted}
            value={name}
            onChangeText={setName}
            autoFocus
            returnKeyType="done"
            onSubmitEditing={handleStart}
          />
          <TouchableOpacity style={styles.startBtn} onPress={handleStart}>
            <LinearGradient colors={Gradients.premium} style={styles.startBtnGrad}>
              <Text style={styles.startBtnText}>Begin My Journey</Text>
              <Ionicons name="arrow-forward" size={20} color="#fff" />
            </LinearGradient>
          </TouchableOpacity>
        </KeyboardAvoidingView>
      </LinearGradient>
    );
  }

  const current = SLIDES[slide];

  return (
    <LinearGradient colors={Gradients.hero} style={styles.container}>
      <StatusBar style="light" />

      {/* Skip */}
      {slide < SLIDES.length - 1 && (
        <TouchableOpacity style={styles.skip} onPress={() => setSlide(SLIDES.length - 1)}>
          <Text style={styles.skipText}>Skip</Text>
        </TouchableOpacity>
      )}

      {/* Slide content */}
      <View style={styles.slideContent}>
        <Text style={styles.slideIcon}>{current.icon}</Text>
        <Text style={styles.slideTitle}>{current.title}</Text>
        <Text style={styles.slideSubtitle}>{current.subtitle}</Text>
      </View>

      {/* Dots */}
      <View style={styles.dots}>
        {SLIDES.map((_, i) => (
          <View
            key={i}
            style={[styles.dot, i === slide && styles.dotActive]}
          />
        ))}
      </View>

      {/* Next button */}
      <TouchableOpacity style={styles.nextBtn} onPress={handleNext}>
        <LinearGradient
          colors={isLast ? Gradients.premium : Gradients.card}
          style={styles.nextBtnGrad}
        >
          <Text style={styles.nextBtnText}>{isLast ? "Let's Go!" : 'Next'}</Text>
          <Ionicons name="arrow-forward" size={20} color={isLast ? '#fff' : Colors.textSecondary} />
        </LinearGradient>
      </TouchableOpacity>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: 24 },

  skip: { position: 'absolute', top: 60, right: 24, zIndex: 10 },
  skipText: { color: Colors.textMuted, fontSize: 15, fontWeight: '600' },

  slideContent: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: height * 0.12,
  },
  slideIcon: { fontSize: 80, marginBottom: 32 },
  slideTitle: {
    fontSize: 28, fontWeight: '800', color: Colors.textPrimary,
    textAlign: 'center', marginBottom: 16, lineHeight: 36,
  },
  slideSubtitle: {
    fontSize: 16, color: Colors.textSecondary,
    textAlign: 'center', lineHeight: 24, paddingHorizontal: 8,
  },

  dots: { flexDirection: 'row', justifyContent: 'center', marginBottom: 40, gap: 8 },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: Colors.border },
  dotActive: { width: 24, backgroundColor: Colors.primaryLight },

  nextBtn: { marginBottom: 50 },
  nextBtnGrad: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    paddingVertical: 16, borderRadius: 16, gap: 8,
  },
  nextBtnText: { fontSize: 17, fontWeight: '700', color: Colors.textPrimary },

  nameContainer: { flex: 1, justifyContent: 'center', paddingBottom: 40 },
  nameTitle: {
    fontSize: 32, fontWeight: '800', color: Colors.textPrimary,
    textAlign: 'center', marginBottom: 12,
  },
  nameSubtitle: {
    fontSize: 16, color: Colors.textSecondary,
    textAlign: 'center', marginBottom: 40, lineHeight: 24,
  },
  input: {
    backgroundColor: Colors.bgCard, borderRadius: 16, paddingHorizontal: 20,
    paddingVertical: 18, fontSize: 18, color: Colors.textPrimary,
    borderWidth: 1, borderColor: Colors.border, marginBottom: 24,
  },
  startBtn: {},
  startBtnGrad: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    paddingVertical: 18, borderRadius: 16, gap: 10,
  },
  startBtnText: { fontSize: 18, fontWeight: '800', color: '#fff' },
});
