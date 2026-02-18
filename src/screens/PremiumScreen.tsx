import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { Colors, Gradients } from '../theme/colors';
import { useUserStore } from '../store/useUserStore';

const FEATURES = [
  { icon: 'sparkles', title: 'Unlimited AI Explanations', desc: 'Explain any verse, any time — no daily limit' },
  { icon: 'book', title: 'Deep Dive Analysis', desc: 'Full theological, linguistic, and historical context for every verse' },
  { icon: 'ban', title: 'No Advertisements', desc: 'A pure, distraction-free reading experience' },
  { icon: 'time', title: 'Historical Context', desc: 'See how verses connect to ancient cultures and biblical history' },
  { icon: 'bookmark', title: 'Unlimited Bookmarks', desc: 'Save as many verses as you want' },
  { icon: 'notifications', title: 'Custom Reminders', desc: 'Set your own reading time every day' },
  { icon: 'stats-chart', title: 'Detailed Reading Stats', desc: 'Track reading speed, consistency, and favorite books' },
  { icon: 'cloud-download', title: 'Offline Mode', desc: 'Read anywhere, even without internet' },
];

const PLANS = [
  { id: 'monthly', label: 'Monthly', price: '$4.99', period: '/month', popular: false, save: '' },
  { id: 'yearly', label: 'Yearly', price: '$29.99', period: '/year', popular: true, save: 'Save 50%' },
  { id: 'lifetime', label: 'Lifetime', price: '$49.99', period: 'one-time', popular: false, save: 'Best Value' },
];

export default function PremiumScreen() {
  const navigation = useNavigation();
  const { isPremium, setPremium } = useUserStore();
  const [selectedPlan, setSelectedPlan] = useState('yearly');

  function handleSubscribe() {
    // In production: integrate with RevenueCat or StoreKit / Google Play Billing
    Alert.alert(
      'Complete Purchase',
      `This is a demo. In the published app, this would open the ${selectedPlan} subscription through Apple/Google Pay.\n\nActivating Premium for demo purposes.`,
      [
        {
          text: 'Activate Demo Premium',
          onPress: () => {
            setPremium(true);
            navigation.goBack();
          },
        },
        { text: 'Cancel', style: 'cancel' },
      ]
    );
  }

  function handleRestore() {
    Alert.alert('Restore Purchases', 'Checking your purchase history...', [
      { text: 'OK' }
    ]);
  }

  if (isPremium) {
    return (
      <View style={styles.root}>
        <StatusBar style="light" />
        <LinearGradient colors={Gradients.hero} style={styles.alreadyPremium}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.closeBtn}>
            <Ionicons name="close" size={24} color={Colors.textPrimary} />
          </TouchableOpacity>
          <Text style={styles.crownEmoji}>👑</Text>
          <Text style={styles.premiumTitle}>You're Premium!</Text>
          <Text style={styles.premiumDesc}>
            Enjoy unlimited AI explanations, deep dives, and an ad-free experience. Thank you for supporting BibleStreak!
          </Text>
          <TouchableOpacity
            style={styles.backBtn}
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.backBtnText}>Continue Reading</Text>
          </TouchableOpacity>
        </LinearGradient>
      </View>
    );
  }

  return (
    <View style={styles.root}>
      <StatusBar style="light" />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>

        {/* Close button */}
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.closeBtnAbs}>
          <Ionicons name="close" size={22} color={Colors.textMuted} />
        </TouchableOpacity>

        {/* Hero */}
        <LinearGradient colors={Gradients.premium} style={styles.hero}>
          <Text style={styles.heroEmoji}>✨</Text>
          <Text style={styles.heroTitle}>BibleStreak Premium</Text>
          <Text style={styles.heroSub}>
            Go deeper into God's Word with unlimited AI insights, no ads, and exclusive features.
          </Text>
        </LinearGradient>

        {/* Features */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>EVERYTHING IN PREMIUM</Text>
          {FEATURES.map((f, i) => (
            <View key={i} style={styles.featureRow}>
              <View style={styles.featureIconBox}>
                <Ionicons name={f.icon as any} size={18} color={Colors.gold} />
              </View>
              <View style={styles.featureContent}>
                <Text style={styles.featureTitle}>{f.title}</Text>
                <Text style={styles.featureDesc}>{f.desc}</Text>
              </View>
            </View>
          ))}
        </View>

        {/* Plans */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>CHOOSE YOUR PLAN</Text>
          {PLANS.map((plan) => (
            <TouchableOpacity
              key={plan.id}
              onPress={() => setSelectedPlan(plan.id)}
              style={[
                styles.planCard,
                selectedPlan === plan.id && styles.planCardSelected,
              ]}
            >
              {plan.popular && (
                <View style={styles.popularBadge}>
                  <Text style={styles.popularText}>Most Popular</Text>
                </View>
              )}
              {plan.save && !plan.popular && (
                <View style={[styles.popularBadge, { backgroundColor: Colors.success }]}>
                  <Text style={styles.popularText}>{plan.save}</Text>
                </View>
              )}
              <View style={styles.planRow}>
                <View style={[
                  styles.planRadio,
                  selectedPlan === plan.id && styles.planRadioSelected,
                ]}>
                  {selectedPlan === plan.id && <View style={styles.planRadioInner} />}
                </View>
                <View style={styles.planInfo}>
                  <Text style={styles.planLabel}>{plan.label}</Text>
                  <Text style={styles.planPeriod}>{plan.period}</Text>
                </View>
                <Text style={styles.planPrice}>{plan.price}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Subscribe CTA */}
        <View style={styles.ctaSection}>
          <TouchableOpacity onPress={handleSubscribe} style={styles.subscribeBtn}>
            <LinearGradient colors={Gradients.premium} style={styles.subscribeBtnGrad}>
              <Ionicons name="star" size={20} color="#fff" />
              <Text style={styles.subscribeBtnText}>Start Premium Now</Text>
            </LinearGradient>
          </TouchableOpacity>

          <Text style={styles.legalText}>
            Cancel anytime. Billed through the App Store or Google Play. By subscribing, you agree to our Terms of Service.
          </Text>

          <TouchableOpacity onPress={handleRestore}>
            <Text style={styles.restoreText}>Restore Purchases</Text>
          </TouchableOpacity>
        </View>

        {/* Testimonials */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>WHAT READERS SAY</Text>
          {[
            { q: '"The AI explanations transformed how I understand Scripture. Like having a Bible scholar in my pocket."', name: 'Sarah M.' },
            { q: '"I\'ve tried dozens of Bible apps. BibleStreak Premium is the only one that kept me reading daily for 200+ days."', name: 'James R.' },
            { q: '"The historical context feature is incredible. I finally understand WHY these passages matter."', name: 'Maria K.' },
          ].map((t, i) => (
            <LinearGradient key={i} colors={Gradients.card} style={styles.testimonialCard}>
              <Text style={styles.testimonialQuote}>{t.q}</Text>
              <Text style={styles.testimonialName}>— {t.name}</Text>
            </LinearGradient>
          ))}
        </View>

        <View style={{ height: 32 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.bgDeep },
  scroll: { paddingBottom: 40 },

  closeBtnAbs: { position: 'absolute', top: 48, right: 20, zIndex: 10, padding: 8 },

  hero: {
    paddingTop: 72, paddingBottom: 40, paddingHorizontal: 24, alignItems: 'center',
  },
  heroEmoji: { fontSize: 48, marginBottom: 12 },
  heroTitle: { fontSize: 28, fontWeight: '900', color: '#fff', marginBottom: 12 },
  heroSub: {
    fontSize: 15, color: 'rgba(255,255,255,0.85)',
    textAlign: 'center', lineHeight: 22,
  },

  section: { paddingHorizontal: 20, marginTop: 28 },
  sectionLabel: {
    fontSize: 11, fontWeight: '700', color: Colors.textMuted,
    letterSpacing: 1.2, marginBottom: 14,
  },

  featureRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 14, marginBottom: 16 },
  featureIconBox: {
    width: 40, height: 40, borderRadius: 12, backgroundColor: Colors.bgCard,
    alignItems: 'center', justifyContent: 'center',
  },
  featureContent: { flex: 1 },
  featureTitle: { color: Colors.textPrimary, fontWeight: '700', fontSize: 15, marginBottom: 2 },
  featureDesc: { color: Colors.textMuted, fontSize: 13, lineHeight: 18 },

  planCard: {
    backgroundColor: Colors.bgCard, borderRadius: 16, padding: 16,
    marginBottom: 10, borderWidth: 2, borderColor: 'transparent', position: 'relative',
  },
  planCardSelected: { borderColor: Colors.gold },
  popularBadge: {
    position: 'absolute', top: -10, right: 16, backgroundColor: Colors.gold,
    paddingHorizontal: 10, paddingVertical: 3, borderRadius: 10,
  },
  popularText: { color: '#fff', fontSize: 11, fontWeight: '800' },
  planRow: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  planRadio: {
    width: 22, height: 22, borderRadius: 11, borderWidth: 2,
    borderColor: Colors.textMuted, alignItems: 'center', justifyContent: 'center',
  },
  planRadioSelected: { borderColor: Colors.gold },
  planRadioInner: { width: 12, height: 12, borderRadius: 6, backgroundColor: Colors.gold },
  planInfo: { flex: 1 },
  planLabel: { color: Colors.textPrimary, fontWeight: '700', fontSize: 16 },
  planPeriod: { color: Colors.textMuted, fontSize: 12 },
  planPrice: { color: Colors.textPrimary, fontWeight: '900', fontSize: 20 },

  ctaSection: { paddingHorizontal: 20, marginTop: 24, alignItems: 'center' },
  subscribeBtn: { width: '100%', marginBottom: 16 },
  subscribeBtnGrad: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    paddingVertical: 18, borderRadius: 16, gap: 10,
  },
  subscribeBtnText: { color: '#fff', fontWeight: '800', fontSize: 17 },
  legalText: {
    color: Colors.textMuted, fontSize: 11, textAlign: 'center',
    lineHeight: 16, marginBottom: 14,
  },
  restoreText: { color: Colors.textSecondary, fontSize: 13, fontWeight: '600' },

  testimonialCard: { borderRadius: 16, padding: 18, marginBottom: 10 },
  testimonialQuote: { color: Colors.textPrimary, fontSize: 14, lineHeight: 22, fontStyle: 'italic', marginBottom: 10 },
  testimonialName: { color: Colors.gold, fontWeight: '700', fontSize: 13 },

  // Already premium state
  alreadyPremium: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 32 },
  closeBtn: { position: 'absolute', top: 48, right: 20 },
  crownEmoji: { fontSize: 64, marginBottom: 20 },
  premiumTitle: { fontSize: 28, fontWeight: '900', color: '#fff', marginBottom: 12 },
  premiumDesc: {
    fontSize: 16, color: 'rgba(255,255,255,0.85)', textAlign: 'center',
    lineHeight: 24, marginBottom: 32,
  },
  backBtn: {
    backgroundColor: 'rgba(255,255,255,0.2)', paddingHorizontal: 28,
    paddingVertical: 14, borderRadius: 16,
  },
  backBtnText: { color: '#fff', fontWeight: '800', fontSize: 16 },
});
