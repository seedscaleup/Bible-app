# BibleStreak — Your Daily Bible Reading Companion

> Read the full Bible in 365 days. Build streaks. Understand Scripture with AI.
> *Think Duolingo, but for the Word of God.*

---

## Features

### Free Tier
- **365-Day Reading Plan** — 3 chapters/day through the entire Bible
- **Streak System** — Daily fire streak, just like Duolingo
- **AI Verse Explanations** — 3 explanations/day (powered by Claude AI)
- **Achievements** — Unlock badges as you hit milestones
- **Verse Bookmarks** — Save your favorite passages
- **Progress Tracking** — See how far you've come

### Premium ($4.99/mo · $29.99/yr · $49.99 lifetime)
- **Unlimited AI Explanations** — No daily limit
- **Deep Dive Analysis** — Full theological + linguistic breakdown
- **Historical Context** — Ancient cultural background for every verse
- **No Ads** — Pure, distraction-free reading
- **Offline Mode** — Read without internet
- **Custom Reminders** — Set your reading time

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | React Native (Expo ~51) |
| Language | TypeScript |
| Navigation | React Navigation 6 |
| State | Zustand + AsyncStorage |
| Gradients | expo-linear-gradient |
| Icons | @expo/vector-icons (Ionicons) |
| AI | Claude API (Anthropic) — mock in dev |
| Bible Text | bolls.life free API (ESV) |
| Payments | RevenueCat (integrate for production) |

---

## Project Structure

```
src/
├── data/
│   ├── bibleBooks.ts        # All 66 books with chapter counts
│   └── readingPlan.ts       # Complete 365-day plan (1,189 chapters)
├── navigation/
│   └── AppNavigator.tsx     # Tab + Stack navigation
├── screens/
│   ├── OnboardingScreen.tsx # 3-slide onboarding + name entry
│   ├── HomeScreen.tsx       # Streak, today's reading, stats
│   ├── ReadingScreen.tsx    # Bible text + AI explanation modal
│   ├── PlanScreen.tsx       # 365-day calendar grid + list
│   ├── ProfileScreen.tsx    # Stats, achievements, bookmarks
│   └── PremiumScreen.tsx    # Subscription paywall
├── services/
│   ├── aiService.ts         # AI explanation engine (Claude API)
│   └── bibleService.ts      # Bible text fetching (bolls.life)
├── store/
│   ├── useUserStore.ts      # User profile, streak, premium status
│   └── useReadingStore.ts   # Reading progress, bookmarks
└── theme/
    └── colors.ts            # Design system colors + gradients
```

---

## Getting Started

```bash
# Install dependencies
npm install

# Start Expo dev server
npx expo start

# Run on iOS Simulator
npx expo start --ios

# Run on Android Emulator
npx expo start --android
```

---

## Connecting Real AI (Claude API)

In `src/services/aiService.ts`, replace the mock with:

```typescript
import Anthropic from '@anthropic-ai/sdk';

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

export async function getAIExplanation(req, isPremium) {
  const msg = await client.messages.create({
    model: 'claude-opus-4-5',
    max_tokens: isPremium ? 600 : 120,
    messages: [{
      role: 'user',
      content: `Explain ${req.book} ${req.chapter}:${req.verse} — "${req.verseText}".
      ${isPremium
        ? 'Include: 1) 2-sentence summary 2) Deep theological analysis 3) Historical context'
        : 'Give a 2-sentence simple explanation for a general audience.'
      }`
    }]
  });
  // Parse response...
}
```

---

## Production Checklist

- [ ] Set `ANTHROPIC_API_KEY` in environment variables (server-side recommended)
- [ ] Integrate **RevenueCat** for App Store + Google Play subscriptions
- [ ] Add **push notifications** via Expo Notifications for daily reminders
- [ ] Submit to App Store & Google Play with correct bundle IDs
- [ ] Add **privacy policy** and **terms of service** (required for subscriptions)
- [ ] Consider **backend** for cross-device sync (Supabase / Firebase)
- [ ] Add proper **Bible translation licensing** (ESV, NIV etc. require licenses)

---

## Design Philosophy

The app is inspired by Duolingo's gamification mechanics applied to spiritual discipline:
- **Streak** creates daily accountability
- **XP** rewards progress over perfection
- **Achievements** celebrate milestones
- **Short daily sessions** (15-20 min) prevent burnout
- **AI explanations** make Scripture accessible to everyone

---

## License

MIT — build freely, share the Word.
