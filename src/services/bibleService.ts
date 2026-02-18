// Bible Text Service
// Uses the free bolls.life API (no key required) or falls back to mock data
// Endpoint: https://bolls.life/get-chapter/{translation}/{book_id}/{chapter}/

export interface BibleVerse {
  verse: number;
  text: string;
  book: string;
  chapter: number;
}

// Book ID mapping for bolls.life API
const BOOK_ID_MAP: Record<string, number> = {
  gen: 1, exo: 2, lev: 3, num: 4, deu: 5, jos: 6, jdg: 7, rut: 8,
  '1sa': 9, '2sa': 10, '1ki': 11, '2ki': 12, '1ch': 13, '2ch': 14,
  ezr: 15, neh: 16, est: 17, job: 18, psa: 19, pro: 20, ecc: 21,
  sng: 22, isa: 23, jer: 24, lam: 25, ezk: 26, dan: 27, hos: 28,
  jol: 29, amo: 30, oba: 31, jon: 32, mic: 33, nam: 34, hab: 35,
  zep: 36, hag: 37, zec: 38, mal: 39, mat: 40, mrk: 41, luk: 42,
  jhn: 43, act: 44, rom: 45, '1co': 46, '2co': 47, gal: 48, eph: 49,
  php: 50, col: 51, '1th': 52, '2th': 53, '1ti': 54, '2ti': 55,
  tit: 56, phm: 57, heb: 58, jas: 59, '1pe': 60, '2pe': 61,
  '1jn': 62, '2jn': 63, '3jn': 64, jud: 65, rev: 66,
};

// Sample verses for offline/demo mode
const SAMPLE_CHAPTERS: Record<string, BibleVerse[]> = {
  'gen-1': [
    { verse: 1, text: 'In the beginning, God created the heavens and the earth.', book: 'Genesis', chapter: 1 },
    { verse: 2, text: 'The earth was without form and void, and darkness was over the face of the deep. And the Spirit of God was hovering over the face of the waters.', book: 'Genesis', chapter: 1 },
    { verse: 3, text: 'And God said, "Let there be light," and there was light.', book: 'Genesis', chapter: 1 },
    { verse: 4, text: 'And God saw that the light was good. And God separated the light from the darkness.', book: 'Genesis', chapter: 1 },
    { verse: 5, text: 'God called the light Day, and the darkness he called Night. And there was evening and there was morning, the first day.', book: 'Genesis', chapter: 1 },
    { verse: 6, text: 'And God said, "Let there be an expanse in the midst of the waters, and let it separate the waters from the waters."', book: 'Genesis', chapter: 1 },
    { verse: 26, text: 'Then God said, "Let us make man in our image, after our likeness. And let them have dominion over the fish of the sea and over the birds of the heavens and over the livestock and over all the earth."', book: 'Genesis', chapter: 1 },
    { verse: 27, text: 'So God created man in his own image, in the image of God he created him; male and female he created them.', book: 'Genesis', chapter: 1 },
    { verse: 31, text: 'And God saw everything that he had made, and behold, it was very good. And there was evening and there was morning, the sixth day.', book: 'Genesis', chapter: 1 },
  ],
  'psa-23': [
    { verse: 1, text: 'The LORD is my shepherd; I shall not want.', book: 'Psalms', chapter: 23 },
    { verse: 2, text: 'He makes me lie down in green pastures. He leads me beside still waters.', book: 'Psalms', chapter: 23 },
    { verse: 3, text: 'He restores my soul. He leads me in paths of righteousness for his name\'s sake.', book: 'Psalms', chapter: 23 },
    { verse: 4, text: 'Even though I walk through the valley of the shadow of death, I will fear no evil, for you are with me; your rod and your staff, they comfort me.', book: 'Psalms', chapter: 23 },
    { verse: 5, text: 'You prepare a table before me in the presence of my enemies; you anoint my head with oil; my cup overflows.', book: 'Psalms', chapter: 23 },
    { verse: 6, text: 'Surely goodness and mercy shall follow me all the days of my life, and I shall dwell in the house of the LORD forever.', book: 'Psalms', chapter: 23 },
  ],
  'jhn-3': [
    { verse: 1, text: 'Now there was a man of the Pharisees named Nicodemus, a ruler of the Jews.', book: 'John', chapter: 3 },
    { verse: 2, text: 'This man came to Jesus by night and said to him, "Rabbi, we know that you are a teacher come from God, for no one can do these signs that you do unless God is with him."', book: 'John', chapter: 3 },
    { verse: 3, text: 'Jesus answered him, "Truly, truly, I say to you, unless one is born again he cannot see the kingdom of God."', book: 'John', chapter: 3 },
    { verse: 16, text: 'For God so loved the world, that he gave his only Son, that whoever believes in him should not perish but have eternal life.', book: 'John', chapter: 3 },
    { verse: 17, text: 'For God did not send his Son into the world to condemn the world, but in order that the world might be saved through him.', book: 'John', chapter: 3 },
  ],
  'pro-3': [
    { verse: 5, text: 'Trust in the LORD with all your heart, and do not lean on your own understanding.', book: 'Proverbs', chapter: 3 },
    { verse: 6, text: 'In all your ways acknowledge him, and he will make straight your paths.', book: 'Proverbs', chapter: 3 },
    { verse: 7, text: 'Be not wise in your own eyes; fear the LORD, and turn away from evil.', book: 'Proverbs', chapter: 3 },
  ],
  'rom-8': [
    { verse: 1, text: 'There is therefore now no condemnation for those who are in Christ Jesus.', book: 'Romans', chapter: 8 },
    { verse: 28, text: 'And we know that for those who love God all things work together for good, for those who are called according to his purpose.', book: 'Romans', chapter: 8 },
    { verse: 38, text: 'For I am sure that neither death nor life, nor angels nor rulers, nor things present nor things to come, nor powers,', book: 'Romans', chapter: 8 },
    { verse: 39, text: 'nor height nor depth, nor anything else in all creation, will be able to separate us from the love of God in Christ Jesus our Lord.', book: 'Romans', chapter: 8 },
  ],
};

function generatePlaceholderVerses(bookName: string, chapter: number, count = 20): BibleVerse[] {
  return Array.from({ length: count }, (_, i) => ({
    verse: i + 1,
    book: bookName,
    chapter,
    text: `[${bookName} ${chapter}:${i + 1}] — This passage will be loaded from the Bible API when connected. The full text is available through the bolls.life API or any standard Bible translation service.`,
  }));
}

export async function fetchChapter(
  bookId: string,
  bookName: string,
  chapter: number
): Promise<BibleVerse[]> {
  const cacheKey = `${bookId}-${chapter}`;

  // Return pre-loaded samples first
  if (SAMPLE_CHAPTERS[cacheKey]) {
    return SAMPLE_CHAPTERS[cacheKey];
  }

  try {
    const numericBookId = BOOK_ID_MAP[bookId];
    if (!numericBookId) throw new Error('Unknown book');

    const response = await fetch(
      `https://bolls.life/get-chapter/ESV/${numericBookId}/${chapter}/`,
      { headers: { Accept: 'application/json' } }
    );

    if (!response.ok) throw new Error('API error');

    const data = await response.json() as Array<{ verse: number; text: string }>;
    return data.map((v) => ({
      verse: v.verse,
      text: v.text,
      book: bookName,
      chapter,
    }));
  } catch {
    // Fallback to placeholder when API is unavailable
    return generatePlaceholderVerses(bookName, chapter);
  }
}
