// AI Explanation Service
// In production, connect to Anthropic Claude API or OpenAI
// Free tier: 3 explanations/day | Premium: unlimited

export interface AIExplanationRequest {
  book: string;
  chapter: number;
  verse: number;
  verseText: string;
}

export interface AIExplanationResponse {
  summary: string;       // Short (free tier)
  deepDive?: string;     // Detailed (premium)
  keyTheme: string;
  historicalContext?: string; // Premium only
}

// Mock explanations keyed by book+chapter+verse
const MOCK_EXPLANATIONS: Record<string, AIExplanationResponse> = {
  'gen-1-1': {
    summary: 'In the beginning, God created everything from nothing — a concept called "creatio ex nihilo." This verse establishes God as the ultimate Creator and source of all existence.',
    deepDive: 'The Hebrew word "Bereshit" (In the beginning) opens Scripture with a declaration of divine sovereignty. "Elohim," a plural form suggesting majesty, acts as the singular Creator. The heavens and earth represent the totality of the created order — what ancient readers understood as the entire cosmos.',
    keyTheme: 'Creation & Divine Sovereignty',
    historicalContext: 'Written in contrast to surrounding Ancient Near Eastern creation myths where multiple gods fought chaotically, Genesis presents a single, sovereign God who creates with purpose and order through speech alone.',
  },
  'gen-1-3': {
    summary: 'God speaks light into existence before creating the sun — showing His word alone has the power to create reality from nothing.',
    deepDive: 'Light here is distinct from the sun (created on Day 4). Many scholars see this as the light of God\'s own presence or the fundamental energy underlying creation. John 1:1-5 echoes this passage, linking creation\'s light to Jesus as the Word of God.',
    keyTheme: 'The Power of God\'s Word',
    historicalContext: 'Light vs. darkness is a universal symbol across ancient cultures. Genesis subverts the idea that darkness is a rival force — it is simply the absence of God\'s creative word.',
  },
  'psa-23-1': {
    summary: 'David describes God as a shepherd who meets all our needs completely — "I shall not want" means lacking nothing essential.',
    deepDive: 'Psalm 23 uses pastoral imagery deeply familiar to the ancient Israelite audience. A shepherd in antiquity was fully responsible for the welfare of the flock — feeding, protecting, guiding, healing. David, himself a former shepherd (1 Sam 17:34-37), writes from personal experience of God\'s provision.',
    keyTheme: 'God\'s Complete Provision',
    historicalContext: 'Shepherding was a common profession in ancient Israel. Kings were often called "shepherds" of their people. David applies this metaphor to YHWH, elevating the image to its highest possible expression.',
  },
  'jhn-3-16': {
    summary: 'God\'s love for humanity is so vast that He gave His only Son, so that everyone who believes in Him receives eternal life instead of condemnation.',
    deepDive: 'This is perhaps the most memorized verse in the Bible. "So loved" (Greek: houtōs ēgapēsen) expresses the manner and depth of God\'s love. "Gave" uses the aorist tense indicating a completed, decisive act — the Incarnation and Crucifixion. "Whoever believes" is inclusive — no ethnic, social, or moral barrier.',
    keyTheme: 'God\'s Love & Salvation',
    historicalContext: 'Jesus speaks these words to Nicodemus, a Pharisee and religious leader who came by night. The contrast is vivid: the most educated religious man of the day needs the same grace as anyone else — faith in the Son.',
  },
  'rom-8-28': {
    summary: 'God works all circumstances — even painful ones — together for the ultimate good of those who love Him and follow His purpose.',
    deepDive: 'Paul does not say every event is good, but that God weaves everything together toward good. "Those who love God" and "called according to His purpose" identify the beneficiaries — believers living in covenant relationship. The "good" ultimately refers to conformity to Christ\'s image (v.29).',
    keyTheme: 'God\'s Sovereign Providence',
    historicalContext: 'Paul writes from his own experience of suffering — shipwrecks, beatings, imprisonment. His confidence in this verse is not theoretical but proven through lived hardship.',
  },
  'pro-3-5': {
    summary: 'True wisdom begins by trusting God completely, not relying on your own reasoning — and letting that trust guide every decision.',
    deepDive: '"Trust" (Hebrew: batach) implies resting your full weight on something. "With all your heart" excludes partial trust. "Lean not on your own understanding" doesn\'t dismiss reason, but warns against making human logic the final authority over divine revelation.',
    keyTheme: 'Wisdom & Trust',
    historicalContext: 'Proverbs was compiled largely from Solomon\'s wisdom tradition. Ancient wisdom literature across the Near East valued human reason highly — Proverbs subverts this by placing divine relationship as the foundation of all true wisdom.',
  },
};

const GENERIC_EXPLANATION: AIExplanationResponse = {
  summary: 'This passage reveals a key aspect of God\'s character and His relationship with His people. Reading it in context of the surrounding chapters deepens its meaning and application.',
  deepDive: 'To fully understand this passage, consider the broader narrative arc of the book, the historical setting, the original language nuances, and how it connects to the rest of Scripture. The Bible\'s 66 books form one coherent story of redemption.',
  keyTheme: 'God\'s Redemptive Story',
  historicalContext: 'Understanding the historical and cultural setting of any Bible passage helps unlock its original meaning — and reveals how powerfully it still speaks today.',
};

// Simulate API delay
const delay = (ms: number) => new Promise((res) => setTimeout(res, ms));

export async function getAIExplanation(
  req: AIExplanationRequest,
  isPremium: boolean
): Promise<AIExplanationResponse> {
  await delay(1200); // Simulate AI response time

  const key = `${req.book.toLowerCase().replace(/\s/g, '')}-${req.chapter}-${req.verse}`;
  const base = MOCK_EXPLANATIONS[key] ?? GENERIC_EXPLANATION;

  if (isPremium) {
    return base;
  }

  // Free tier: summary + key theme only
  return {
    summary: base.summary,
    keyTheme: base.keyTheme,
  };
}

// In production, replace with:
// import Anthropic from '@anthropic-ai/sdk';
// const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });
// const msg = await client.messages.create({
//   model: 'claude-opus-4-5',
//   max_tokens: isPremium ? 500 : 150,
//   messages: [{ role: 'user', content: `Explain ${req.book} ${req.chapter}:${req.verse} — "${req.verseText}" in ${isPremium ? 'detail' : '2-3 sentences'}` }],
// });
