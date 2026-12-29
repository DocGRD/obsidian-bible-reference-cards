"use strict";

/**
 * Protestant canon plus the Apocrypha/LXX books that appear in STEPBible
 * lexicon citations. Tuple: name, number, vault slug, Blue Letter Bible code
 * (empty when BLB has no passage page), chapter count, aliases.
 * STEP/OSIS forms such as Mat, Jhn, 1Co, Jol, Nam, and I Jhn are included.
 */
const BOOKS = [
  ["Genesis", 1, "genesis", "gen", 50, ["Gen", "Gn", "Ge"]],
  ["Exodus", 2, "exodus", "exo", 40, ["Exod", "Exo", "Ex"]],
  ["Leviticus", 3, "leviticus", "lev", 27, ["Lev", "Le"]],
  ["Numbers", 4, "numbers", "num", 36, ["Num", "Nu", "Nm"]],
  ["Deuteronomy", 5, "deuteronomy", "deu", 34, ["Deut", "Deu", "Dt", "De"]],
  ["Joshua", 6, "joshua", "jos", 24, ["Josh", "Jos", "Jsh"]],
  ["Judges", 7, "judges", "jdg", 21, ["Judg", "Jdg", "Jdgs", "Jgs"]],
  ["Ruth", 8, "ruth", "rth", 4, ["Rth", "Rut", "Ru", "Rt"]],
  ["1 Samuel", 9, "1-samuel", "1sa", 31, ["1 Sam", "1Sam", "1 Sa", "1Sa", "1 Sm", "1Sm", "I Samuel", "I Sam", "I Sa", "1st Samuel"]],
  ["2 Samuel", 10, "2-samuel", "2sa", 24, ["2 Sam", "2Sam", "2 Sa", "2Sa", "2 Sm", "2Sm", "II Samuel", "II Sam", "II Sa", "2nd Samuel"]],
  ["1 Kings", 11, "1-kings", "1ki", 22, ["1 Kgs", "1Kgs", "1 Ki", "1Ki", "1 Kin", "1Kin", "I Kings", "I Kgs", "I Ki", "1st Kings"]],
  ["2 Kings", 12, "2-kings", "2ki", 25, ["2 Kgs", "2Kgs", "2 Ki", "2Ki", "2 Kin", "2Kin", "II Kings", "II Kgs", "II Ki", "2nd Kings"]],
  ["1 Chronicles", 13, "1-chronicles", "1ch", 29, ["1 Chron", "1Chron", "1 Chr", "1Chr", "1 Ch", "1Ch", "I Chronicles", "I Chron", "I Ch", "1st Chronicles"]],
  ["2 Chronicles", 14, "2-chronicles", "2ch", 36, ["2 Chron", "2Chron", "2 Chr", "2Chr", "2 Ch", "2Ch", "II Chronicles", "II Chron", "II Ch", "2nd Chronicles"]],
  ["Ezra", 15, "ezra", "ezr", 10, ["Ezr"]],
  ["Nehemiah", 16, "nehemiah", "neh", 13, ["Neh", "Ne"]],
  ["Esther", 17, "esther", "est", 10, ["Esth", "Est", "Es"]],
  ["Job", 18, "job", "job", 42, ["Jb"]],
  ["Psalms", 19, "psalms", "psa", 150, ["Psalm", "Pslm", "Psa", "Ps", "Psm"]],
  ["Proverbs", 20, "proverbs", "pro", 31, ["Prov", "Pro", "Prv", "Pr"]],
  ["Ecclesiastes", 21, "ecclesiastes", "ecc", 12, ["Eccles", "Eccl", "Ecc", "Ec", "Qoh"]],
  ["Song of Solomon", 22, "song-of-solomon", "sng", 8, ["Song of Songs", "Song of Sol", "Canticles", "Cant", "SOS", "SoS", "Song", "Sng", "Cng"]],
  ["Isaiah", 23, "isaiah", "isa", 66, ["Isa", "Is"]],
  ["Jeremiah", 24, "jeremiah", "jer", 52, ["Jer", "Je", "Jr"]],
  ["Lamentations", 25, "lamentations", "lam", 5, ["Lam", "La"]],
  ["Ezekiel", 26, "ezekiel", "eze", 48, ["Ezek", "Eze", "Ezk"]],
  ["Daniel", 27, "daniel", "dan", 12, ["Dan", "Da", "Dn"]],
  ["Hosea", 28, "hosea", "hos", 14, ["Hos", "Ho"]],
  ["Joel", 29, "joel", "joe", 3, ["Joel", "Joe", "Jol", "Jl"]],
  ["Amos", 30, "amos", "amo", 9, ["Amo", "Am"]],
  ["Obadiah", 31, "obadiah", "oba", 1, ["Obad", "Oba", "Ob"]],
  ["Jonah", 32, "jonah", "jon", 4, ["Jon", "Jnh"]],
  ["Micah", 33, "micah", "mic", 7, ["Mic", "Mc"]],
  ["Nahum", 34, "nahum", "nah", 3, ["Nah", "Nam", "Na"]],
  ["Habakkuk", 35, "habakkuk", "hab", 3, ["Hab", "Hb"]],
  ["Zephaniah", 36, "zephaniah", "zep", 3, ["Zeph", "Zep", "Zp"]],
  ["Haggai", 37, "haggai", "hag", 2, ["Hag", "Hg"]],
  ["Zechariah", 38, "zechariah", "zec", 14, ["Zech", "Zec", "Zc"]],
  ["Malachi", 39, "malachi", "mal", 4, ["Mal", "Ml"]],
  ["Matthew", 40, "matthew", "mat", 28, ["Matt", "Mat", "Mt"]],
  ["Mark", 41, "mark", "mar", 16, ["Mrk", "Mar", "Mk", "Mr"]],
  ["Luke", 42, "luke", "luk", 24, ["Luk", "Lk", "Lu"]],
  ["John", 43, "john", "jhn", 21, ["Jhn", "Jn", "Joh"]],
  ["Acts", 44, "acts", "act", 28, ["Act", "Ac"]],
  ["Romans", 45, "romans", "rom", 16, ["Rom", "Ro", "Rm"]],
  ["1 Corinthians", 46, "1-corinthians", "1co", 16, ["1 Cor", "1Cor", "1 Co", "1Co", "I Corinthians", "I Cor", "I Co", "1st Corinthians"]],
  ["2 Corinthians", 47, "2-corinthians", "2co", 13, ["2 Cor", "2Cor", "2 Co", "2Co", "II Corinthians", "II Cor", "II Co", "2nd Corinthians"]],
  ["Galatians", 48, "galatians", "gal", 6, ["Gal", "Ga"]],
  ["Ephesians", 49, "ephesians", "eph", 6, ["Eph"]],
  ["Philippians", 50, "philippians", "phl", 4, ["Phil", "Php", "Pp"]],
  ["Colossians", 51, "colossians", "col", 4, ["Col"]],
  ["1 Thessalonians", 52, "1-thessalonians", "1th", 5, ["1 Thess", "1Thess", "1 Thes", "1Thes", "1 Th", "1Th", "I Thessalonians", "I Thess", "I Th", "1st Thessalonians"]],
  ["2 Thessalonians", 53, "2-thessalonians", "2th", 3, ["2 Thess", "2Thess", "2 Thes", "2Thes", "2 Th", "2Th", "II Thessalonians", "II Thess", "II Th", "2nd Thessalonians"]],
  ["1 Timothy", 54, "1-timothy", "1ti", 6, ["1 Tim", "1Tim", "1 Ti", "1Ti", "1 Tm", "1Tm", "I Timothy", "I Tim", "I Ti", "1st Timothy"]],
  ["2 Timothy", 55, "2-timothy", "2ti", 4, ["2 Tim", "2Tim", "2 Ti", "2Ti", "2 Tm", "2Tm", "II Timothy", "II Tim", "II Ti", "2nd Timothy"]],
  ["Titus", 56, "titus", "tit", 3, ["Tit", "Ti"]],
  ["Philemon", 57, "philemon", "phm", 1, ["Phlm", "Phm", "Philem"]],
  ["Hebrews", 58, "hebrews", "heb", 13, ["Heb"]],
  ["James", 59, "james", "jas", 5, ["Jas", "Jam", "Jm"]],
  ["1 Peter", 60, "1-peter", "1pe", 5, ["1 Pet", "1Pet", "1 Pe", "1Pe", "1 Pt", "1Pt", "I Peter", "I Pet", "I Pe", "1st Peter"]],
  ["2 Peter", 61, "2-peter", "2pe", 3, ["2 Pet", "2Pet", "2 Pe", "2Pe", "2 Pt", "2Pt", "II Peter", "II Pet", "II Pe", "2nd Peter"]],
  ["1 John", 62, "1-john", "1jo", 5, ["1 John", "1John", "1 Jn", "1Jn", "1 Jo", "1Jo", "1 Jhn", "1Jhn", "1 Joh", "1Joh", "I John", "I Jn", "I Jo", "I Jhn", "1st John"]],
  ["2 John", 63, "2-john", "2jo", 1, ["2 John", "2John", "2 Jn", "2Jn", "2 Jo", "2Jo", "2 Jhn", "2Jhn", "2 Joh", "2Joh", "II John", "II Jn", "II Jo", "II Jhn", "2nd John"]],
  ["3 John", 64, "3-john", "3jo", 1, ["3 John", "3John", "3 Jn", "3Jn", "3 Jo", "3Jo", "3 Jhn", "3Jhn", "3 Joh", "3Joh", "III John", "III Jn", "III Jo", "III Jhn", "3rd John"]],
  ["Jude", 65, "jude", "jud", 1, ["Jud"]],
  ["Revelation", 66, "revelation", "rev", 22, ["Rev", "Re", "Rv", "Apocalypse", "Apoc"]],
  ["Tobit", 67, "tobit", "", 14, ["Tob", "Tb"]],
  ["Judith", 68, "judith", "", 16, ["Jdt", "Jdth", "Jth"]],
  ["Wisdom", 69, "wisdom", "", 19, ["Wis", "Wisdom of Solomon", "Ws"]],
  ["Sirach", 70, "sirach", "", 51, ["Sir", "Ecclesiasticus", "Ecclus"]],
  ["Baruch", 71, "baruch", "", 6, ["Bar"]],
  ["1 Maccabees", 72, "1-maccabees", "", 16, ["1 Macc", "1Macc", "1 Ma", "1Ma", "1 Mac", "1Mac", "I Maccabees", "I Macc", "I Ma"]],
  ["2 Maccabees", 73, "2-maccabees", "", 15, ["2 Macc", "2Macc", "2 Ma", "2Ma", "2 Mac", "2Mac", "II Maccabees", "II Macc", "II Ma"]],
  ["3 Maccabees", 74, "3-maccabees", "", 7, ["3 Macc", "3Macc", "3 Ma", "3Ma", "3 Mac", "3Mac", "III Maccabees", "III Macc", "III Ma"]],
  ["4 Maccabees", 75, "4-maccabees", "", 18, ["4 Macc", "4Macc", "4 Ma", "4Ma", "4 Mac", "4Mac", "IV Maccabees", "IV Macc", "IV Ma"]],
  ["1 Esdras", 76, "1-esdras", "", 9, ["1 Esd", "1Esd", "1 Es", "1Es", "I Esdras", "I Esd", "I Es"]],
  ["2 Esdras", 77, "2-esdras", "", 16, ["2 Esd", "2Esd", "2 Es", "2Es", "II Esdras", "II Esd", "II Es"]],
  ["Prayer of Manasseh", 78, "prayer-of-manasseh", "", 1, ["Prayer of Manasses", "Pr Man", "PrMan", "Man"]],
];

const VERSIONS = [
  "WEB", "KJV", "BSB", "ESV", "NIV", "NASB", "NASB95", "NKJV", "NLT", "CSB",
  "RSV", "NRSV", "NET", "LSB", "ASV", "YLT", "DBY", "AMP", "HCSB", "CEV",
  "NAB", "NJB", "GNT", "MSG", "ULT", "UST", "SBLGNT", "WLC",
];

const VERSION_SET = new Set(VERSIONS);

/** Map a lowercase, collapsed alias to a book record. */
const ALIAS_MAP = new Map();
for (const [name, num, slug, blb, maxCh, aliases] of BOOKS) {
  const rec = { name, num, slug, blb, maxCh };
  const keys = [name, ...aliases];
  for (const k of keys) ALIAS_MAP.set(normKey(k), rec);
}

function normKey(s) {
  return String(s).toLowerCase().replace(/\./g, "").replace(/\s+/g, " ").trim();
}

function escapeRe(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function bookAlt(entries) {
  return Array.from(new Set(
    entries.flatMap(([name, , , , , aliases]) => [name, ...aliases])
  )).sort((a, b) => b.length - a.length).map((n) => {
    // Allow flexible whitespace and optional dots: "1 Cor." / "1  Cor"
    return escapeRe(n).replace(/\\?\s+/g, "\\s+").replace(/\\\./g, "\\.?");
  }).join("|");
}

// 3Ki / 4Ki are Septuagint Kingdoms labels. They are matched everywhere so a
// citation cannot split, and they resolve to Kings only inside a lexicon section.
const LEXICON_ONLY_ABBREVS = ["3Ki", "3 Ki", "III Ki", "4Ki", "4 Ki", "IV Ki"];
const BOOK_ALT = bookAlt(BOOKS.concat(LEXICON_ONLY_ABBREVS.map((abbr) => [abbr, 0, "", "", 0, []])));
// 1/2/3/4 Samuel, Corinthians, John, Maccabees, and the rest. Their names start
// with a number, so "and 1 Cor 13" must not be read as verse 1 of the previous ref.
const NUMBERED_BOOK_ALT = bookAlt(BOOKS.filter(([name]) => /^[1234]\s/.test(name)));
// Abbott-Smith / TBESG lexicon citations use LXX Kingdoms numbering.
const LXX_LEXICON_BOOKS = {
  "1ki": "1 Samuel",
  "1 ki": "1 Samuel",
  "i ki": "1 Samuel",
  "2ki": "2 Samuel",
  "2 ki": "2 Samuel",
  "ii ki": "2 Samuel",
  "3ki": "1 Kings",
  "3 ki": "1 Kings",
  "iii ki": "1 Kings",
  "4ki": "2 Kings",
  "4 ki": "2 Kings",
  "iv ki": "2 Kings",
};
const LEXICON_HEADING_RE = /^##(?!#)\s+Modern Lexicon\b.*(?:Abbott-Smith|TBESG)/i;
const NEXT_H2_RE = /^##(?!#)\s+/;
// "5Ki.1:1" or "5Ki 1:1": a numbered abbreviation, known or not.
const NUMBERED_ABBREV_CITATION_RE = /^\d{1,2}[A-Za-z]{1,8}(?:\.\s*|\s+)\d{1,3}\s*[.:]\s*\d/;
// Space after the book ("John 3:16", "Mat 8:8") or a dot with optional space
// ("Mat.8:8", "Mat. 8:8"). A bare "Mat8:8" stays unmatched.
const BOOK_CHAPTER_SEP = "(?:\\.\\s*|\\s+)";

const VERSION_ALT = VERSIONS.slice().sort((a, b) => b.length - a.length).map(escapeRe).join("|");


const LOWER_STOP = new Set([
  "is", "am", "so", "no", "or", "an", "as", "be", "by", "do", "go", "if", "in",
  "at", "we", "us", "it", "on", "to", "he", "me", "my", "job", "la", "de", "le",
  "re", "man", "bar",
]);

function isAmbiguousLowercase(rawBook) {
  if (rawBook !== rawBook.toLowerCase()) return false;
  const k = normKey(rawBook);
  return LOWER_STOP.has(k);
}

function lookupBook(rawBook) {
  return ALIAS_MAP.get(normKey(rawBook)) || null;
}

/** True when `index` sits under ## Modern Lexicon — Abbott-Smith / TBESG. */
function inLexiconSection(fullText, index) {
  const before = String(fullText || "").slice(0, Math.max(0, index));
  const lines = before.split("\n");
  for (let i = lines.length - 1; i >= 0; i--) {
    const line = lines[i];
    if (LEXICON_HEADING_RE.test(line)) return true;
    if (NEXT_H2_RE.test(line)) return false;
  }
  return false;
}

/**
 * Resolve a matched book token. Inside a lexicon section, 1Ki–4Ki follow
 * Septuagint Kingdoms numbering. Outside it, 1Ki and 2Ki stay 1–2 Kings,
 * and 3Ki / 4Ki stay unresolved.
 */
function resolveBookAlias(rawBook, fullText, index) {
  const key = normKey(rawBook);
  if (inLexiconSection(fullText, index) && LXX_LEXICON_BOOKS[key]) {
    return lookupBook(LXX_LEXICON_BOOKS[key]);
  }
  return lookupBook(rawBook);
}

function startsWithNumberedAbbrevCitation(text) {
  return NUMBERED_ABBREV_CITATION_RE.test(text);
}

/** Chapter:verse glued to an abbreviation, such as 3Ki.16:31 or Jdth.12:7. */
function gluedAbbrevBefore(text, index) {
  const before = String(text || "").slice(0, index);
  if (/\d{1,2}[A-Za-z]{1,8}\.?\s*$/.test(before)) return true;
  const glued = before.match(/([A-Za-z]{2,8})\.$/);
  return !!(glued && !lookupBook(glued[1]));
}


// Named references use : or . between chapter and verse. A semicolon starts
// a new segment (Gen 2:15-25; 3:16-19), not a cross-chapter dash.
// Bare "Mark 2" / "James 1" stay unmatched unless "Book 3; 4" (whole chapters).
// Numbered books are different: "1 Cor 13", "I John 1", and "1st Corinthians 13"
// are that book and chapter. A leading 1/2/3 would otherwise be eaten as a
// continuation verse ("5:13-14 and 1" + leftover "Cor 13").
const CORE_RE = new RegExp(
  "(?<![\\w])(" + BOOK_ALT + ")" +
  BOOK_CHAPTER_SEP +
  "(\\d{1,3})" +
  "\\s*[.:]\\s*" +
  "(\\d{1,3})" +
  "(?:\\s*[-–—]\\s*(?:(\\d{1,3})\\s*[.:]\\s*)?(\\d{1,3}))?",
  "gi"
);

const BARE_CHAPTERS_RE = new RegExp(
  "(?<![\\w])(" + BOOK_ALT + ")" +
  BOOK_CHAPTER_SEP +
  "(\\d{1,3})" +
  "(?=\\s*;\\s*\\d{1,3}(?!\\s*[.:]))",
  "gi"
);

const BOOKLESS_RE = new RegExp(
  "(?<![\\w§#])(\\d{1,3})(?!\\d)\\s*:\\s*(\\d{1,3})(?!\\d)" +
  "(?:\\s*[-–—]\\s*(?:(\\d{1,3})(?!\\d)\\s*:\\s*)?(\\d{1,3})(?!\\d))?" +
  "(?!\\s*(?:AM|PM|am|pm)\\b)",
  "g"
);

const VERSE_FORM_RE = new RegExp(
  "(?<![\\w])(vv?\\.?|verses?)\\s+(\\d{1,3})(?:\\s*[-–—]\\s*(\\d{1,3}))?",
  "gi"
);

const CONT_HEAD_RE = /^(?:[,;]|\s+and\s+|\s+or\s+|\s+cf\.?\s+)/i;

// True when `text` begins with a book alias already known to the plugin
// (full name, abbreviation, Roman numeral, or ordinal such as "1st").
const BOOK_NAME_RE = new RegExp("^(?:" + BOOK_ALT + ")\\.?(?![\\w])", "i");
// After a named citation, "Act.20:4 21:29" keeps the same book. A following
// numbered book such as "2Ti.4:20" is not a chapter continuation.
const SPACE_CHAPTER_RE = /^\s+(?=\d{1,3}\s*[.:]\s*\d)/;

function startsWithBookName(text) {
  return BOOK_NAME_RE.test(text) || startsWithNumberedAbbrevCitation(text);
}

// Whole chapter of a numbered book, with no verse and no "; 4" chapter list.
// "1 Cor 13:4" stays with CORE_RE. "1 Cor 13; 14" stays with BARE_CHAPTERS_RE.
const NUMBERED_BOOK_CHAPTER_RE = new RegExp(
  "(?<![\\w])(" + NUMBERED_BOOK_ALT + ")" +
  BOOK_CHAPTER_SEP +
  "(\\d{1,3})" +
  "(?![\\w])" +
  "(?!\\s*[.:]\\s*\\d)" +
  "(?!\\s*;\\s*\\d{1,3}(?!\\s*[.:]))",
  "gi"
);

function makeRange(chapter, start, end) {
  const s = Number(start);
  const e = end === undefined || end === null ? s : Number(end);
  if (end === 999) return { chapter: Number(chapter), start: s, end: 999 };
  if (e === 999) return { chapter: Number(chapter), start: s, end: 999 };
  return { chapter: Number(chapter), start: Math.min(s, e), end: Math.max(s, e) };
}

function wholeChapter(chapter) {
  return { chapter: Number(chapter), start: 1, end: 999 };
}

function addCoreRanges(ranges, book, chapter, verseStart, endChapterOrUndef, verseEndOrUndef) {
  let verseEnd = verseStart;
  let endChapter = chapter;
  if (verseEndOrUndef !== undefined && verseEndOrUndef !== null) {
    if (endChapterOrUndef !== undefined && endChapterOrUndef !== null) {
      endChapter = Number(endChapterOrUndef);
      verseEnd = Number(verseEndOrUndef);
    } else {
      verseEnd = Number(verseEndOrUndef);
    }
  }
  if (chapter < 1 || chapter > book.maxCh) return false;
  if (endChapter < 1 || endChapter > book.maxCh) return false;
  if (verseStart < 1 || verseEnd < 1) return false;
  if (endChapter === chapter) {
    ranges.push(makeRange(chapter, verseStart, verseEnd));
  } else if (endChapter > chapter) {
    ranges.push({ chapter, start: verseStart, end: 999 });
    for (let c = chapter + 1; c < endChapter; c++) ranges.push(wholeChapter(c));
    ranges.push({ chapter: endChapter, start: 1, end: verseEnd });
  } else {
    ranges.push({ chapter, start: verseStart, end: verseStart });
  }
  return true;
}

/**
 * Consume ", 10", "; 3:16-19", "; 4", "and 2:18" after a named or book-less core.
 * After ',' a bare number is a verse in the current chapter.
 * After ';' a bare number is a whole chapter; chapter:verse is a new chapter segment.
 * 'and' / 'or' / 'cf.' follow the chapter:verse rule when a colon is present,
 * otherwise they behave like a comma (same-chapter verse).
 * A book name after the separator is a new reference, not another verse.
 * "and 1 Cor 13" stops here so "1" is not taken as verse 1; the same goes for
 * "1st Corinthians", "2 John", and the other numbered-book aliases.
 */
function parseContinuationTail(text, start, book, initialChapter, opts) {
  const allowSpaceChapter = !!(opts && opts.spaceChapter);
  const ranges = [];
  let i = start;
  let chapter = initialChapter;
  const max = text.length;
  while (i < max) {
    const slice = text.slice(i);
    const head = CONT_HEAD_RE.exec(slice);
    let sep;
    let spaceChapter = false;
    if (head) {
      sep = head[0];
    } else if (allowSpaceChapter) {
      const spaced = SPACE_CHAPTER_RE.exec(slice);
      if (!spaced) break;
      sep = spaced[0];
      spaceChapter = true;
    } else {
      break;
    }
    let j = i + sep.length;
    const ws = text.slice(j).match(/^\s*/);
    if (ws) j += ws[0].length;
    if (startsWithBookName(text.slice(j))) break;
    const num = text.slice(j).match(/^(\d{1,3})(?:\s*[.:]\s*(\d{1,3}))?(?:\s*[-–—]\s*(?:(\d{1,3})\s*[.:]\s*)?(\d{1,3}))?/);
    if (!num) break;
    const n1 = Number(num[1]);
    const hasColon = num[2] !== undefined;
    if (spaceChapter && !hasColon) break;
    const isSemi = /^\s*;/.test(sep);
    if (hasColon) {
      const ok = addCoreRanges(ranges, book, n1, Number(num[2]), num[3] !== undefined ? Number(num[3]) : undefined, num[4] !== undefined ? Number(num[4]) : undefined);
      if (!ok) break;
      chapter = num[3] !== undefined ? Number(num[3]) : n1;
    } else if (isSemi) {
      if (n1 < 1 || n1 > book.maxCh) break;
      ranges.push(wholeChapter(n1));
      chapter = n1;
    } else {
      // comma / and / or / cf. with a bare number: verse in current chapter
      const endV = num[4] !== undefined ? Number(num[4]) : n1;
      if (n1 < 1 || endV < 1) break;
      ranges.push(makeRange(chapter, n1, endV));
    }
    i = j + num[0].length;
  }
  let version = null;
  const rest = text.slice(i);
  const ver = rest.match(new RegExp("^\\s*[(\\[]?\\s*(" + VERSION_ALT + ")\\s*[)\\]]?", "i"));
  if (ver) {
    version = ver[1].toUpperCase();
    if (!VERSION_SET.has(version)) version = null;
    else i += ver[0].length;
  }
  return { ranges, end: i, version };
}

function pushNamedRef(out, text, book, rawBook, index, end, ranges, version) {
  const raw = text.slice(index, end).replace(/\s+$/, "");
  if (!ranges.length) return;
  out.push({
    index,
    length: raw.length,
    raw,
    book: book.name,
    num: book.num,
    slug: book.slug,
    blb: book.blb,
    maxCh: book.maxCh,
    version: version && VERSION_SET.has(version) ? version : null,
    ranges,
    explicitBook: true,
  });
}

function blockUnresolvedCitation(text, match, occupied, blocked) {
  const dummy = { maxCh: 999 };
  const chapter = Number(match[2]) || 1;
  const tail = parseContinuationTail(text, match.index + match[0].length, dummy, chapter, { spaceChapter: true });
  const end = tail.end;
  occupied.push({ start: match.index, end });
  if (blocked) blocked.push({ index: match.index, length: Math.max(0, end - match.index) });
}

function parseNamedReferences(text, opts) {
  const out = [];
  if (!text) return out;
  const preceding = (opts && opts.precedingText) || "";
  const blocked = opts && opts.blocked;
  const occupied = [];
  function overlaps(a, b) {
    return a < b.end && b.start < (a + 1);
  }
  function fullIndex(localIndex) {
    return preceding.length + localIndex;
  }
  const context = preceding + text;

  CORE_RE.lastIndex = 0;
  let m;
  while ((m = CORE_RE.exec(text))) {
    if (isAmbiguousLowercase(m[1])) continue;
    const book = resolveBookAlias(m[1], context, fullIndex(m.index));
    if (!book) {
      blockUnresolvedCitation(text, m, occupied, blocked);
      continue;
    }
    const chapter = Number(m[2]);
    const verseStart = Number(m[3]);
    const ranges = [];
    if (!addCoreRanges(ranges, book, chapter, verseStart, m[4] !== undefined ? Number(m[4]) : undefined, m[5] !== undefined ? Number(m[5]) : undefined)) {
      continue;
    }
    const lastCh = ranges[ranges.length - 1].chapter;
    const tail = parseContinuationTail(text, m.index + m[0].length, book, lastCh, { spaceChapter: true });
    ranges.push(...tail.ranges);
    const end = tail.end;
    occupied.push({ start: m.index, end });
    pushNamedRef(out, text, book, m[1], m.index, end, ranges, tail.version);
  }

  BARE_CHAPTERS_RE.lastIndex = 0;
  while ((m = BARE_CHAPTERS_RE.exec(text))) {
    if (isAmbiguousLowercase(m[1])) continue;
    const book = resolveBookAlias(m[1], context, fullIndex(m.index));
    if (!book) continue;
    const startCh = Number(m[2]);
    if (startCh < 1 || startCh > book.maxCh) continue;
    // skip if this book+chapter is already inside a core match (shouldn't be, no colon)
    if (occupied.some((o) => m.index >= o.start && m.index < o.end)) continue;
    const ranges = [wholeChapter(startCh)];
    const tail = parseContinuationTail(text, m.index + m[0].length, book, startCh, { spaceChapter: true });
    ranges.push(...tail.ranges);
    if (ranges.length < 2) continue; // need at least "Book N; M"
    occupied.push({ start: m.index, end: tail.end });
    pushNamedRef(out, text, book, m[1], m.index, tail.end, ranges, tail.version);
  }

  NUMBERED_BOOK_CHAPTER_RE.lastIndex = 0;
  while ((m = NUMBERED_BOOK_CHAPTER_RE.exec(text))) {
    if (isAmbiguousLowercase(m[1])) continue;
    const book = resolveBookAlias(m[1], context, fullIndex(m.index));
    if (!book) continue;
    const chapter = Number(m[2]);
    if (chapter < 1 || chapter > book.maxCh) continue;
    const matchEnd = m.index + m[0].length;
    if (occupied.some((o) => m.index < o.end && matchEnd > o.start)) continue;
    const tail = parseContinuationTail(text, matchEnd, book, chapter, { spaceChapter: true });
    // Keep a trailing version ("1 Cor 13 ESV"). Do not swallow "and 7" or
    // "; 4:5"; those belong to the following reference, not this chapter.
    let end = matchEnd;
    let version = null;
    if (!tail.ranges.length) {
      end = tail.end;
      version = tail.version;
    }
    if (occupied.some((o) => m.index < o.end && end > o.start)) continue;
    occupied.push({ start: m.index, end });
    pushNamedRef(out, text, book, m[1], m.index, end, [wholeChapter(chapter)], version);
  }

  // Unknown numbered abbreviations such as 5Ki.1:1 are not in BOOK_ALT.
  // Occupy them so a comma cannot turn the leading digit into a verse.
  const unknownNumbered = /(?<![\w])\d{1,2}[A-Za-z]{1,8}(?:\.\s*|\s+)\d{1,3}\s*[.:]\s*\d{1,3}(?:\s*[-–—]\s*(?:(?:\d{1,3})\s*[.:]\s*)?(?:\d{1,3}))?/g;
  while ((m = unknownNumbered.exec(text))) {
    const matchEnd = m.index + m[0].length;
    if (occupied.some((o) => m.index < o.end && matchEnd > o.start)) continue;
    const token = m[0].match(/^\d{1,2}\s*[A-Za-z]{1,8}/);
    if (token && resolveBookAlias(token[0], context, fullIndex(m.index))) continue;
    const fake = { index: m.index, 0: m[0], 2: (m[0].match(/(\d{1,3})\s*[.:]/) || [])[1] };
    blockUnresolvedCitation(text, fake, occupied, blocked);
  }

  out.sort((a, b) => a.index - b.index);
  return out;
}

function isInsideNamed(named, index, length) {
  const end = index + (length || 0);
  return named.some((r) => index >= r.index && end <= r.index + r.length);
}

function interveningIsTight(text, from, to) {
  const mid = text.slice(from, to);
  return /^(?:\s*[,;]\s*|\s+and\s+|\s+or\s+|\s+cf\.?\s*|\s*)$/i.test(mid);
}

function inferBookFromToken(token) {
  if (!token) return null;
  const spaced = String(token).replace(/[_/]+/g, " ").replace(/-/g, " ").trim();
  let book = lookupBook(spaced);
  if (book) return book;
  const hyphen = String(token).replace(/_/g, "-").toLowerCase();
  for (const [name, num, slug, blb, maxCh] of BOOKS) {
    if (slug === hyphen) return { name, num, slug, blb, maxCh };
  }
  return ALIAS_MAP.get(normKey(spaced)) || null;
}

/**
 * Primary book for a note: filename (Obsidian title), then first H1, then folder.
 * Frontmatter is ignored. Returns { book, chapter } or { book: null, chapter: null }.
 */
function inferPrimaryBook(sourcePath, fileText) {
  const empty = { book: null, chapter: null };
  const path = String(sourcePath || "").replace(/\\/g, "/");
  const parts = path.split("/").filter(Boolean);
  const filename = parts.length ? parts[parts.length - 1].replace(/\.md$/i, "") : "";

  function fromName(name) {
    if (!name) return null;
    // james-001-16-18 or 1-john-002-3-6
    const slugCh = name.match(/^([0-9]?-?[A-Za-z][A-Za-z0-9-]*)-(\d{3})(?:-\d+(?:-\d+)?)?$/i);
    if (slugCh) {
      const book = inferBookFromToken(slugCh[1]) || lookupBook(slugCh[1].replace(/-/g, " "));
      if (book) return { book, chapter: Number(slugCh[2]) };
    }
    const named = parseNamedReferences(name.replace(/;/g, ":").replace(/–/g, "-"));
    if (named.length) {
      return { book: lookupBook(named[0].book), chapter: named[0].ranges[0].chapter };
    }
    // "1 John 2;26-27 notes"
    const loose = name.match(new RegExp("(" + BOOK_ALT + ")" + BOOK_CHAPTER_SEP + "(\\d{1,3})", "i"));
    if (loose) {
      const book = lookupBook(loose[1]);
      if (book) return { book, chapter: Number(loose[2]) };
    }
    const bookOnly = inferBookFromToken(name);
    if (bookOnly) return { book: bookOnly, chapter: null };
    return null;
  }

  const fromFile = fromName(filename);
  if (fromFile && fromFile.book) return fromFile;

  let heading = "";
  if (fileText) {
    let body = String(fileText);
    if (body.startsWith("---")) {
      const end = body.indexOf("\n---", 3);
      if (end >= 0) body = body.slice(end + 4);
    }
    const h1 = body.match(/^\s*#\s+(.+)$/m);
    if (h1) heading = h1[1].trim();
  }
  const fromHead = fromName(heading);
  if (fromHead && fromHead.book) return fromHead;

  for (let i = parts.length - 2; i >= 0; i--) {
    const seg = parts[i];
    if (/^(bible-commentary|commentary|teaching|sermon notes|study|notes|exegesis)$/i.test(seg)) continue;
    const book = inferBookFromToken(seg) || lookupBook(seg.replace(/-/g, " "));
    if (book) return { book, chapter: null };
  }
  return empty;
}

function bookRecordFromRef(ref) {
  return { name: ref.book, num: ref.num, slug: ref.slug, blb: ref.blb, maxCh: ref.maxCh };
}

function lastPrimaryChapter(named, atIndex, primaryBook) {
  if (!primaryBook) return null;
  let ch = null;
  for (const r of named) {
    if (r.index + r.length > atIndex) break;
    if (r.num === primaryBook.num && r.ranges.length) {
      ch = r.ranges[r.ranges.length - 1].chapter;
    }
  }
  return ch;
}

function tightContextRef(fullText, named, atIndex) {
  for (let i = named.length - 1; i >= 0; i--) {
    const r = named[i];
    const end = r.index + r.length;
    if (end > atIndex) continue;
    if (interveningIsTight(fullText, end, atIndex)) return r;
    break;
  }
  return null;
}

function lastNamedBefore(named, atIndex) {
  let best = null;
  for (const r of named) {
    if (r.index + r.length <= atIndex) best = r;
    else break;
  }
  return best;
}

function buildResolved(book, index, length, raw, ranges, version) {
  return {
    index,
    length,
    raw,
    book: book.name,
    num: book.num,
    slug: book.slug,
    blb: book.blb,
    maxCh: book.maxCh,
    version: version || null,
    ranges,
    explicitBook: false,
  };
}

/**
 * Parse scripture references in `text`.
 * opts.precedingText: earlier markdown in the same note (for reading-view sections).
 * opts.primaryBook / opts.primaryChapter: from inferPrimaryBook (title, then folder).
 *
 * Context rule (documented in the plugin README):
 *  - Tight continuations after a named book ("," / ";" / "and") keep that book.
 *  - A book name in that spot ("and 1 Cor 13", "cf. 1st John 1") is a new reference.
 *  - Other book-less forms (1:17, v. 17, vv. 16-18, verse 5, (3:16)) use the
 *    note's primary book (filename/title, then folder) when there is one.
 *  - If the note has no primary book, they use the most recent named book earlier
 *    in the note (section-level, as in a multi-book study).
 *  - If none of those yields a book, the text stays unlinked.
 *  - Times (3:16 PM) and section numbers (§4.3, or dotted 4.1) are not linked.
 */
function parseReferences(text, opts) {
  const blocked = [];
  const named = parseNamedReferences(text || "", {
    precedingText: (opts && opts.precedingText) || "",
    blocked,
  });
  if (!opts) return named;

  const preceding = opts.precedingText || "";
  const primary = opts.primaryBook || null;
  const primaryChapter = opts.primaryChapter || null;
  const full = preceding + (text || "");
  const offset = preceding.length;

  const precedingNamed = parseNamedReferences(preceding);
  const allNamed = precedingNamed.concat(named.map((r) => Object.assign({}, r, { index: r.index + offset })));

  const out = named.slice();
  if (!text) return out;

  function resolveBookAndChapter(atFullIndex, verseOnly) {
    const tight = tightContextRef(full, allNamed, atFullIndex);
    if (tight) {
      const ch = tight.ranges.length ? tight.ranges[tight.ranges.length - 1].chapter : null;
      return { book: bookRecordFromRef(tight), chapter: ch, version: tight.version };
    }
    if (primary) {
      let ch = lastPrimaryChapter(allNamed, atFullIndex, primary);
      if (ch == null) ch = primaryChapter;
      return { book: primary, chapter: ch, version: null };
    }
    const last = lastNamedBefore(allNamed, atFullIndex);
    if (last) {
      const ch = last.ranges.length ? last.ranges[last.ranges.length - 1].chapter : null;
      return { book: bookRecordFromRef(last), chapter: ch, version: last.version };
    }
    return { book: null, chapter: null, version: null };
  }

  // Book-less chapter:verse (colon required, not a time, not inside a named ref)
  BOOKLESS_RE.lastIndex = 0;
  let m;
  while ((m = BOOKLESS_RE.exec(text))) {
    if (isInsideNamed(named, m.index, m[0].length)) continue;
    if (blocked.some((b) => m.index >= b.index && m.index < b.index + b.length)) continue;
    // leading char: skip §4:3 or word-internal
    if (m.index > 0 && /[A-Za-z0-9]/.test(text[m.index - 1])) continue;
    if (gluedAbbrevBefore(text, m.index)) continue;
    const ctx = resolveBookAndChapter(offset + m.index, false);
    if (!ctx.book) continue;
    const ranges = [];
    if (!addCoreRanges(ranges, ctx.book, Number(m[1]), Number(m[2]), m[3] !== undefined ? Number(m[3]) : undefined, m[4] !== undefined ? Number(m[4]) : undefined)) {
      continue;
    }
    const lastCh = ranges[ranges.length - 1].chapter;
    const tail = parseContinuationTail(text, m.index + m[0].length, ctx.book, lastCh);
    ranges.push(...tail.ranges);
    const end = tail.end;
    const raw = text.slice(m.index, end).replace(/\s+$/, "");
    if (named.some((r) => r.index < end && r.index + r.length > m.index)) continue;
    out.push(buildResolved(ctx.book, m.index, raw.length, raw, ranges, tail.version || ctx.version));
  }

  VERSE_FORM_RE.lastIndex = 0;
  while ((m = VERSE_FORM_RE.exec(text))) {
    if (isInsideNamed(named, m.index, m[0].length)) continue;
    if (blocked.some((b) => m.index >= b.index && m.index < b.index + b.length)) continue;
    if (out.some((r) => m.index >= r.index && m.index < r.index + r.length)) continue;
    const ctx = resolveBookAndChapter(offset + m.index, true);
    if (!ctx.book || !ctx.chapter) continue;
    const startV = Number(m[2]);
    const endV = m[3] !== undefined ? Number(m[3]) : startV;
    if (startV < 1 || endV < 1) continue;
    const ranges = [makeRange(ctx.chapter, startV, endV)];
    const raw = m[0].replace(/\s+$/, "");
    out.push(buildResolved(ctx.book, m.index, raw.length, raw, ranges, ctx.version));
  }

  out.sort((a, b) => a.index - b.index);
  // drop overlapping weaker (book-less) matches if they collide
  const cleaned = [];
  for (const r of out) {
    if (cleaned.some((c) => r.index < c.index + c.length && r.index + r.length > c.index)) continue;
    cleaned.push(r);
  }
  return cleaned;
}

function parseCommaTail(tail, defaultChapter) {
  // Kept for any older callers; new code uses parseContinuationTail.
  const book = { maxCh: 999 };
  const r = parseContinuationTail((tail && /^\s*[,;]/.test(tail) ? tail : "," + (tail || "")), 0, book, defaultChapter);
  return r.ranges;
}

function pad2(n) { return String(n).padStart(2, "0"); }
function pad3(n) { return String(n).padStart(3, "0"); }

function chapterPath(bookNum, slug, version, chapter) {
  const v = String(version || "web").toLowerCase();
  return `bible/${pad2(bookNum)}-${slug}/${v}/${slug}-${pad3(chapter)}.md`;
}

function blbUrl(version, blbBook, chapter, verse) {
  const v = String(version || "kjv").toLowerCase();
  const versePart = verse ? `${verse}` : "1";
  return `https://www.blueletterbible.org/${v}/${blbBook}/${chapter}/${versePart}/`;
}

function stripMarkup(s) {
  return String(s)
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<\/(p|div|li|h[1-6])>/gi, "\n")
    .replace(/<em>|<i>/gi, "")
    .replace(/<\/em>|<\/i>/gi, "")
    .replace(/<span[^>]*>/gi, "")
    .replace(/<\/span>/gi, "")
    .replace(/<[^>]+>/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, "\"")
    .replace(/&#39;|&apos;/g, "'")
    .replace(/\[\[[^\]]*\|([^\]]+)\]\]/g, "$1")
    .replace(/\[\[([^\]|#]+)(?:#[^\]|]+)?\]\]/g, "$1")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/\*([^*]+)\*/g, "$1")
    .replace(/^[ \t]+/gm, (sp) => {
      // Keep poetry indent markers (em-spaces / tabs) as a light indent.
      if (/[\u2003\u00a0\t]/.test(sp)) return "  ";
      return "";
    })
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

/**
 * Pull one or more verses out of a chapter note.
 * Verses look like: **16** text of the verse ^v16
 */
function extractVerses(markdown, startVerse, endVerse) {
  const found = [];
  if (!markdown) return found;
  const re = /(?:^|\n)\s*\*\*(\d+)\*\*\s*([\s\S]*?)\s*\^v\1\b/g;
  let m;
  const wantStart = startVerse || 1;
  const wantEnd = endVerse || 999;
  while ((m = re.exec(markdown))) {
    const n = Number(m[1]);
    if (n < wantStart) continue;
    if (n > wantEnd) break;
    const text = stripMarkup(m[2]);
    if (text) found.push({ verse: n, text });
  }
  return found;
}

function formatPassage(items) {
  return items.map((it) => it.verse + "  " + it.text).join("\n\n");
}

function isWholeChapterRange(range) {
  return !!range && range.start === 1 && range.end === 999;
}

/** "Galatians 5:13-14", "John 3:18", "1 Corinthians 13". */
function formatOneRange(book, range) {
  if (isWholeChapterRange(range)) return book + " " + range.chapter;
  if (range.end === 999) return book + " " + range.chapter + ":" + range.start + "-end";
  if (range.start === range.end) return book + " " + range.chapter + ":" + range.start;
  return book + " " + range.chapter + ":" + range.start + "-" + range.end;
}

/**
 * A cross-chapter span is stored as chapter:verse-through-end, then whole
 * middle chapters, then the closing chapter:verse. Show it as one citation
 * ("Genesis 1:1-2:3") instead of splitting the opening chapter off.
 */
function crossChapterSpan(ranges, i) {
  const first = ranges[i];
  if (!first || first.end !== 999 || i + 1 >= ranges.length) return null;
  let k = i + 1;
  while (
    k < ranges.length &&
    ranges[k].chapter === ranges[k - 1].chapter + 1 &&
    isWholeChapterRange(ranges[k])
  ) {
    k++;
  }
  if (k >= ranges.length) return null;
  const last = ranges[k];
  if (last.chapter !== ranges[k - 1].chapter + 1) return null;
  if (last.start !== 1 || last.end === 999) return null;
  return { lastIndex: k, first, last };
}

/**
 * Card title for a parsed reference. Always the resolved book plus chapter
 * and verse, including when the link text is only "5:13-14" or "18".
 * Each segment repeats the book, so "John 3:16 and 18" is
 * "John 3:16; John 3:18".
 */
function formatReferenceHeading(ref) {
  if (!ref) return "";
  const book = ref.book || "";
  const ranges = ref.ranges || [];
  if (!book || !ranges.length) return String(ref.raw || "").trim();
  const parts = [];
  for (let i = 0; i < ranges.length; i++) {
    const span = crossChapterSpan(ranges, i);
    if (span) {
      // The closing range always starts at verse 1, so "1:1-2:3" means through 2:3.
      const endLabel = span.last.chapter + ":" + span.last.end;
      parts.push(book + " " + span.first.chapter + ":" + span.first.start + "-" + endLabel);
      i = span.lastIndex;
      continue;
    }
    parts.push(formatOneRange(book, ranges[i]));
  }
  let title = parts.join("; ");
  if (ref.version && VERSION_SET.has(ref.version)) title += " " + ref.version;
  return title;
}

function displayVersion(code) {
  if (!code) return "";
  return String(code).toUpperCase();
}

/** Translations fetched live from Blue Letter Bible's ScriptTagger tooltip endpoint. */
const LIVE_BLB_VERSIONS = {
  esv: "ESV",
  nasb95: "NASB95",
  nkjv: "NKJV",
  nasb: "NASB",
};

const LIVE_CACHE_MAX = 400;
const PREFETCH_CONCURRENCY = 2;
const PREFETCH_DELAY_MS = 300;
const LIVE_VERSE_MAX = 7;
/**
 * ScriptTagger tooltip used by Blue Letter Bible on websites and blogs.
 * It is not documented as a general API. Permission to call it from this
 * plugin has been requested and has not been received. Fresh installs keep
 * liveBlbFetch off. Any text that is fetched stays in memory and is not saved.
 * Requests are serialized, with a short gap, and identify this plugin.
 */
const BLB_TOOLTIP_URL = "https://www.blueletterbible.org/remoteExtensions/toolTip/toolTipRemote.cfm";
const BLB_MIN_INTERVAL_MS = 500;
/** Ko-fi page for the gift link in settings. */
const FUNDING_URL = "https://ko-fi.com/glenndewar";

function isLiveBlbVersion(code) {
  return !!LIVE_BLB_VERSIONS[String(code || "").toLowerCase()];
}

/**
 * Book token for the ScriptTagger tooltip id.
 * "1 Samuel" -> "1Samuel"; "Song of Solomon" -> "SongofSolomon".
 * Underscores are rejected by the endpoint.
 */
function blbTooltipBook(name) {
  return String(name).replace(/^([123])\s+/, "$1").replace(/\s+/g, "");
}

function blbTooltipId(version, bookName, range) {
  const ver = LIVE_BLB_VERSIONS[String(version).toLowerCase()] || String(version).toUpperCase();
  const book = blbTooltipBook(bookName);
  let end = range.end;
  if (!end || end === range.start) {
    return ver + "." + book + "." + range.chapter + "." + range.start;
  }
  if (end === 999) end = range.start + (LIVE_VERSE_MAX - 1);
  if (end < range.start) end = range.start;
  if (end === range.start) return ver + "." + book + "." + range.chapter + "." + range.start;
  return ver + "." + book + "." + range.chapter + "." + range.start + "-" + end;
}

/** Join a JS expression of concatenated single-quoted strings. Never eval. */
function joinJsStringConcat(src) {
  let i = 0;
  const s = String(src || "");
  let out = "";
  const n = s.length;
  while (i < n) {
    while (i < n && /\s/.test(s[i])) i++;
    if (i >= n) break;
    if (s.startsWith("//", i)) {
      const nl = s.indexOf("\n", i);
      i = nl < 0 ? n : nl + 1;
      continue;
    }
    if (s[i] === "'") {
      i++;
      let chunk = "";
      while (i < n) {
        if (s[i] === "\\") {
          const nch = s[i + 1];
          if (nch === "n") chunk += "\n";
          else if (nch === "t") chunk += "\t";
          else if (nch === "r") chunk += "\r";
          else if (nch === "\\" || nch === "'" || nch === '"') chunk += nch;
          else if (nch) chunk += nch;
          i += 2;
          continue;
        }
        if (s[i] === "'") { i++; break; }
        chunk += s[i++];
      }
      out += chunk;
      while (i < n && /\s/.test(s[i])) i++;
      if (s[i] === "+") { i++; continue; }
      break;
    }
    break;
  }
  return out;
}

function decodeBasicEntities(s) {
  return String(s)
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, "\"")
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)))
    .replace(/&#x([0-9a-fA-F]+);/g, (_, n) => String.fromCharCode(parseInt(n, 16)));
}

function stripHtmlText(s) {
  return decodeBasicEntities(
    String(s)
      .replace(/<br\s*\/?>/gi, " ")
      .replace(/<[^>]+>/g, "")
  ).replace(/\s+/g, " ").trim();
}

/**
 * Parse the JavaScript payload returned by BLB's toolTipRemote.cfm endpoint.
 * That payload assigns HTML to o.responseText and calls handleSuccess; we never eval it.
 */
function parseBlbTooltipResponse(body) {
  const result = { verses: [], more: false, moreUrl: "", title: "", error: false };
  if (!body || typeof body !== "string") {
    result.error = true;
    return result;
  }
  const assign = body.match(/o\.responseText\s*=\s*([\s\S]*?);\s*(?:\r?\n)\s*BLB\.Tagger/);
  let html = assign ? joinJsStringConcat(assign[1]) : "";
  if (!html) html = body;
  const titleM = html.match(/<h6>([^<]+)<\/h6>/i);
  if (titleM) result.title = decodeBasicEntities(titleM[1]).trim();
  if (/Blue Letter Bible - Error/i.test(result.title) || (/Blue Letter Bible - Error/i.test(body) && !/<span class="vRef">/i.test(html))) {
    result.error = true;
    return result;
  }
  const moreM = html.match(/<a\b[^>]*href="([^"]+)"[^>]*>\s*More\s*(?:&#187;|&raquo;|»)?\s*<\/a>/i);
  if (moreM) {
    result.more = true;
    result.moreUrl = moreM[1];
  }
  const re = /<span class="vRef">\s*(\d+)\s*<\/span>\s*([\s\S]*?)(?=<span class="vRef">|<a\b[^>]*>\s*More\b|<\/div>|$)/gi;
  let m;
  while ((m = re.exec(html))) {
    const n = Number(m[1]);
    let text = m[2];
    text = text.replace(/^[\s\S]*?<\/a>\s*[-–—]\s*/, "");
    text = stripHtmlText(text);
    if (n && text) result.verses.push({ verse: n, text });
  }
  if (!result.verses.length) result.error = true;
  return result;
}

const core = {
  BOOKS,
  VERSIONS,
  LIVE_BLB_VERSIONS,
  LIVE_CACHE_MAX,
  LIVE_VERSE_MAX,
  BLB_TOOLTIP_URL,
  parseReferences,
  parseNamedReferences,
  inferPrimaryBook,
  inferBookFromToken,
  parseContinuationTail,
  lookupBook,
  inLexiconSection,
  resolveBookAlias,
  chapterPath,
  blbUrl,
  extractVerses,
  stripMarkup,
  formatPassage,
  formatReferenceHeading,
  displayVersion,
  isLiveBlbVersion,
  blbTooltipBook,
  blbTooltipId,
  joinJsStringConcat,
  parseBlbTooltipResponse,
  createPrefetchQueue,
  liveVersionForRef,
  liveRequestRanges,
  prefetchKey,
  rangesAlreadyCached,
  pad2,
  pad3,
};


/**
 * In-memory prefetch queue for live (BLB) passage fetches.
 * De-dupes by key, caps concurrency, delays between starts, and can cancel
 * work that has not started yet. In-flight work is left to finish.
 */
function createPrefetchQueue(options) {
  const opts = options || {};
  const concurrency = opts.concurrency || PREFETCH_CONCURRENCY;
  const delayMs = opts.delayMs == null ? PREFETCH_DELAY_MS : opts.delayMs;
  const schedule = opts.schedule || ((fn, ms) => setTimeout(fn, ms));
  const cancelSchedule = opts.cancelSchedule || clearTimeout;

  let paused = false;
  let active = 0;
  let timer = null;
  const queue = [];
  const queuedKeys = new Map();
  const inFlight = new Map();

  function enqueue(key, task) {
    const existing = queuedKeys.get(key);
    if (existing && !existing.cancelled) return existing.promise;
    if (inFlight.has(key)) return inFlight.get(key);
    let resolve, reject;
    const promise = new Promise((res, rej) => { resolve = res; reject = rej; });
    const item = { key, task, cancelled: false, promise, resolve, reject };
    queue.push(item);
    queuedKeys.set(key, item);
    kick();
    return promise;
  }

  function cancel(key) {
    const item = queuedKeys.get(key);
    if (!item || item.cancelled) return false;
    if (inFlight.has(key)) return false;
    item.cancelled = true;
    queuedKeys.delete(key);
    item.resolve({ cancelled: true });
    return true;
  }

  function pause() { paused = true; }
  function resume() {
    if (!paused) return;
    paused = false;
    kick();
  }

  function pending() {
    return queue.filter((i) => !i.cancelled);
  }

  function kick() {
    if (timer != null || paused) return;
    if (active >= concurrency && pending().length === 0) return;
    if (active >= concurrency) return;
    if (pending().length === 0) return;
    const wait = active > 0 ? delayMs : 0;
    timer = schedule(tick, wait);
  }

  function nextPending() {
    while (queue.length) {
      const item = queue.shift();
      if (queuedKeys.get(item.key) === item) queuedKeys.delete(item.key);
      if (!item.cancelled) return item;
    }
    return null;
  }

  function tick() {
    timer = null;
    if (paused) return;
    if (active >= concurrency) {
      return;
    }
    const item = nextPending();
    if (!item) return;
    start(item);
    if (pending().length && !paused) kick();
  }

  function start(item) {
    active++;
    let p;
    try {
      p = Promise.resolve(item.task());
    } catch (err) {
      p = Promise.reject(err);
    }
    inFlight.set(item.key, item.promise);
    // Keep de-dupe working while in flight.
    queuedKeys.set(item.key, item);
    p.then(
      (v) => { if (!item.cancelled) item.resolve(v); },
      (e) => { if (!item.cancelled) item.reject(e); }
    ).finally(() => {
      active--;
      inFlight.delete(item.key);
      if (queuedKeys.get(item.key) === item) queuedKeys.delete(item.key);
      kick();
    });
  }

  function clear() {
    for (const item of queue) {
      if (!item.cancelled) {
        item.cancelled = true;
        item.resolve({ cancelled: true });
      }
    }
    queue.length = 0;
    queuedKeys.clear();
    if (timer != null) {
      cancelSchedule(timer);
      timer = null;
    }
  }

  return {
    enqueue,
    cancel,
    pause,
    resume,
    clear,
    pendingCount: () => pending().length,
    inFlightCount: () => inFlight.size,
    isPaused: () => paused,
  };
}

function liveVersionForRef(ref, fallbackVersion) {
  const requested = ref && ref.version ? ref.version.toLowerCase() : null;
  const fallback = (fallbackVersion || "web").toLowerCase();
  if (requested && isLiveBlbVersion(requested)) return requested;
  if (!requested && isLiveBlbVersion(fallback)) return fallback;
  return null;
}

function liveRequestRanges(ref) {
  const out = [];
  if (!ref || !ref.ranges) return out;
  let shown = 0;
  for (const range of ref.ranges) {
    if (shown >= LIVE_VERSE_MAX) break;
    const room = LIVE_VERSE_MAX - shown;
    let end = range.end;
    if (!end || end === 999) end = range.start + room - 1;
    else if (end > range.start + room - 1) end = range.start + room - 1;
    out.push({ chapter: range.chapter, start: range.start, end });
    shown += Math.max(1, end - range.start + 1);
  }
  return out;
}

function prefetchKey(ref, version) {
  const parts = liveRequestRanges(ref).map((r) => r.chapter + ":" + r.start + "-" + r.end);
  return String(version).toLowerCase() + "|" + (ref.book || "") + "|" + parts.join(",");
}

function rangesAlreadyCached(cache, version, book, ranges) {
  if (!cache) return false;
  return ranges.every((r) => cache.has(blbTooltipId(version, book, r)));
}

const { Plugin, PluginSettingTab, Setting, Notice, requestUrl, MarkdownView } = require("obsidian");

const DEFAULTS = {
  fallbackVersion: "web",
  prefetchVisible: true,
  // Off until Blue Letter Bible grants permission. A vault with no data.json
  // uses local WEB / KJV / BSB and links to the passage on blueletterbible.org.
  liveBlbFetch: false,
};

const SKIP_TAGS = new Set(["A", "CODE", "PRE", "SCRIPT", "STYLE", "BUTTON", "TEXTAREA", "INPUT", "SVG"]);

function ancestorSkipped(node, root) {
  let p = node.parentElement;
  while (p && p !== root) {
    if (SKIP_TAGS.has(p.tagName)) return true;
    if (p.classList && (p.classList.contains("brh-ref") || p.classList.contains("brh-card") || p.classList.contains("internal-embed"))) return true;
    p = p.parentElement;
  }
  return false;
}

function isBibleChapterPath(sourcePath) {
  if (!sourcePath) return false;
  return sourcePath === "bible" || sourcePath.startsWith("bible/");
}

/** Build the note text that precedes a rendered text node, using the full file when possible. */
function precedingContext(precedingBase, sectionSource, renderedBefore, nodeValue) {
  if (sectionSource) {
    const hay = sectionSource;
    const startAt = Math.max(0, hay.indexOf(renderedBefore) === 0 ? renderedBefore.length : 0);
    const hit = nodeValue ? hay.indexOf(nodeValue, startAt) : -1;
    if (hit >= 0) return precedingBase + hay.slice(0, hit);
  }
  return precedingBase + (renderedBefore || "");
}

module.exports = class BibleReferenceCards extends Plugin {
  async onload() {
    this.settings = Object.assign({}, DEFAULTS, await this.loadData());
    this.activeCard = null;
    this._hoverTimer = null;
    this._leaveTimer = null;
    this.chapterCache = new Map();
    this.liveCache = new Map();
    this.noteTextCache = new Map();
    this._inflightFetches = new Map();
    this._blbChain = Promise.resolve();
    this._blbNotBefore = 0;
    this._prefetchQueue = createPrefetchQueue();
    this._refOfSpan = new WeakMap();
    this._editorPrefetchTimer = null;
    this.applyPrefetchState();

    this.addSettingTab(new BRHSettingTab(this.app, this));

    this.registerMarkdownPostProcessor((el, ctx) => {
      if (isBibleChapterPath(ctx.sourcePath)) return;
      return this.linkify(el, ctx);
    });

    this.registerDomEvent(document, "click", (ev) => {
      if (!this.activeCard) return;
      const t = ev.target;
      if (this.activeCard.contains(t)) return;
      if (t && t.closest && t.closest(".brh-ref")) return;
      this.closeCard();
    });

    this.registerDomEvent(document, "keydown", (ev) => {
      if (ev.key === "Escape") this.closeCard();
    });

    this.registerDomEvent(document, "visibilitychange", () => {
      if (!this._prefetchQueue) return;
      if (document.hidden) this._prefetchQueue.pause();
      else this._prefetchQueue.resume();
    });

    this.registerEvent(this.app.workspace.on("active-leaf-change", () => this.scheduleEditorPrefetch()));
    this.registerEvent(this.app.workspace.on("editor-change", () => this.scheduleEditorPrefetch()));
    this.registerDomEvent(document, "scroll", () => this.scheduleEditorPrefetch(), { capture: true, passive: true });
  }

  onunload() {
    this.closeCard();
    if (this._prefetchObserver) {
      this._prefetchObserver.disconnect();
      this._prefetchObserver = null;
    }
    if (this._prefetchQueue) this._prefetchQueue.clear();
    if (this._editorPrefetchTimer) {
      window.clearTimeout(this._editorPrefetchTimer);
      this._editorPrefetchTimer = null;
    }
    if (this._inflightFetches) this._inflightFetches.clear();
    if (this.liveCache) this.liveCache.clear();
    if (this.noteTextCache) this.noteTextCache.clear();
  }

  async readNoteText(path) {
    if (!path) return "";
    if (this.noteTextCache && this.noteTextCache.has(path)) return this.noteTextCache.get(path);
    const file = this.app.vault.getAbstractFileByPath(path);
    if (!file) {
      if (this.noteTextCache) this.noteTextCache.set(path, "");
      return "";
    }
    try {
      const text = await this.app.vault.cachedRead(file);
      if (this.noteTextCache) this.noteTextCache.set(path, text);
      return text;
    } catch (e) {
      return "";
    }
  }

  setupPrefetchObserver() {
    if (typeof IntersectionObserver === "undefined") return;
    if (this._prefetchObserver) this._prefetchObserver.disconnect();
    const margin = Math.max(400, Math.round((typeof window !== "undefined" && window.innerHeight) || 800));
    this._prefetchObserver = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        const ref = this._refOfSpan && this._refOfSpan.get(entry.target);
        if (!ref) continue;
        if (entry.isIntersecting) this.prefetchRef(ref);
        else this.cancelPrefetch(ref);
      }
    }, { root: null, rootMargin: margin + "px 0px", threshold: 0 });
  }

  observeRef(span, ref) {
    if (!span || !ref) return;
    if (this._refOfSpan) this._refOfSpan.set(span, ref);
    span.brhRef = ref;
    if (!this.settings || this.settings.prefetchVisible === false) return;
    if (this.settings.liveBlbFetch !== true) return;
    if (!liveVersionForRef(ref, this.settings.fallbackVersion)) return;
    if (this._prefetchObserver) this._prefetchObserver.observe(span);
  }

  prefetchRef(ref) {
    if (!this.settings || this.settings.prefetchVisible === false) return;
    if (this.settings.liveBlbFetch !== true) return;
    if (this._prefetchQueue && this._prefetchQueue.isPaused()) return;
    const version = liveVersionForRef(ref, this.settings && this.settings.fallbackVersion);
    if (!version) return;
    const ranges = liveRequestRanges(ref);
    if (rangesAlreadyCached(this.liveCache, version, ref.book, ranges)) return;
    const key = prefetchKey(ref, version);
    if (!this._prefetchQueue) this._prefetchQueue = createPrefetchQueue();
    this._prefetchQueue.enqueue(key, () => this.loadLivePassage(ref, version));
  }

  cancelPrefetch(ref) {
    if (!this._prefetchQueue || !ref) return;
    const version = liveVersionForRef(ref, this.settings && this.settings.fallbackVersion);
    if (!version) return;
    this._prefetchQueue.cancel(prefetchKey(ref, version));
  }

  setPrefetchEnabled(enabled) {
    this.settings.prefetchVisible = !!enabled;
    this.applyPrefetchState();
  }

  /** Prefetch only while live Blue Letter Bible fetch is explicitly on. */
  applyPrefetchState() {
    const live = !!(this.settings && this.settings.liveBlbFetch === true);
    const prefetch = !!(this.settings && this.settings.prefetchVisible !== false);
    if (!live || !prefetch) {
      if (this._prefetchQueue) this._prefetchQueue.clear();
      if (this._prefetchObserver) {
        this._prefetchObserver.disconnect();
        this._prefetchObserver = null;
      }
      return;
    }
    this.setupPrefetchObserver();
    if (typeof document !== "undefined") {
      const spans = document.querySelectorAll(".brh-ref");
      for (const span of spans) {
        const ref = (this._refOfSpan && this._refOfSpan.get(span)) || span.brhRef;
        if (ref) this.observeRef(span, ref);
      }
    }
    this.scheduleEditorPrefetch();
  }

  scheduleEditorPrefetch() {
    if (!this.settings || this.settings.prefetchVisible === false) return;
    if (this.settings.liveBlbFetch !== true) return;
    if (this._editorPrefetchTimer) window.clearTimeout(this._editorPrefetchTimer);
    this._editorPrefetchTimer = window.setTimeout(() => {
      this._editorPrefetchTimer = null;
      this.prefetchEditorVisible();
    }, 200);
  }

  prefetchEditorVisible() {
    if (!this.settings || this.settings.prefetchVisible === false) return;
    if (this._prefetchQueue && this._prefetchQueue.isPaused()) return;
    if (typeof MarkdownView === "undefined") return;
    const view = this.app.workspace.getActiveViewOfType(MarkdownView);
    if (!view || !view.editor) return;
    if (typeof view.getMode === "function" && view.getMode() === "preview") return;
    // Live preview already decorates .brh-ref; IntersectionObserver covers those.
    if (view.contentEl && view.contentEl.querySelector(".brh-ref")) return;
    const editor = view.editor;
    const sourcePath = view.file && view.file.path ? view.file.path : "";
    if (isBibleChapterPath(sourcePath)) return;
    let fromLine = 0;
    let toLine = editor.lastLine();
    try {
      const cm = editor.cm;
      if (cm && cm.visibleRanges && cm.visibleRanges.length && cm.state) {
        const doc = cm.state.doc;
        const first = cm.visibleRanges[0].from;
        const last = cm.visibleRanges[cm.visibleRanges.length - 1].to;
        const pad = Math.max(40, Math.round(((typeof window !== "undefined" && window.innerHeight) || 800) / 24));
        fromLine = Math.max(0, doc.lineAt(first).number - 1 - pad);
        toLine = Math.min(editor.lastLine(), doc.lineAt(Math.min(last, doc.length)).number - 1 + pad);
      } else {
        const cur = editor.getCursor();
        fromLine = Math.max(0, cur.line - 50);
        toLine = Math.min(editor.lastLine(), cur.line + 80);
      }
    } catch (e) {
      const cur = editor.getCursor();
      fromLine = Math.max(0, cur.line - 50);
      toLine = Math.min(editor.lastLine(), cur.line + 80);
    }
    const preceding = fromLine > 0 ? editor.getRange({ line: 0, ch: 0 }, { line: fromLine, ch: 0 }) : "";
    const lastLine = editor.getLine(toLine) || "";
    const text = editor.getRange({ line: fromLine, ch: 0 }, { line: toLine, ch: lastLine.length });
    const fileText = this.noteTextCache && this.noteTextCache.get(sourcePath);
    const primary = inferPrimaryBook(sourcePath, fileText || preceding + text);
    const refs = core.parseReferences(text, {
      precedingText: preceding,
      primaryBook: primary.book,
      primaryChapter: primary.chapter,
    });
    for (const ref of refs) this.prefetchRef(ref);
  }

  async saveSettings() {
    await this.saveData(this.settings);
  }

  async linkify(el, ctx) {
    const sourcePath = ctx.sourcePath || "";
    const fileText = sourcePath ? await this.readNoteText(sourcePath) : "";
    const primary = inferPrimaryBook(sourcePath, fileText);
    let precedingBase = "";
    let sectionSource = "";
    const section = ctx && typeof ctx.getSectionInfo === "function" ? ctx.getSectionInfo(el) : null;
    if (fileText && section && typeof section.lineStart === "number") {
      const lines = fileText.split("\n");
      const start = Math.max(0, section.lineStart);
      precedingBase = start > 0 ? lines.slice(0, start).join("\n") + "\n" : "";
      if (typeof section.text === "string") sectionSource = section.text;
      else {
        const end = typeof section.lineEnd === "number" ? section.lineEnd : start;
        sectionSource = lines.slice(start, end + 1).join("\n");
      }
    }
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, {
      acceptNode: (node) => {
        if (!node.nodeValue || !node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
        if (ancestorSkipped(node, el)) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      },
    });
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    let renderedBefore = "";
    for (const node of nodes) {
      const preceding = precedingContext(precedingBase, sectionSource, renderedBefore, node.nodeValue);
      this.wrapNode(node, ctx, {
        precedingText: preceding,
        primaryBook: primary.book,
        primaryChapter: primary.chapter,
      });
      renderedBefore += node.nodeValue || "";
    }
  }

  wrapNode(node, ctx, parseOpts) {
    const text = node.nodeValue;
    const refs = core.parseReferences(text, parseOpts || {});
    if (!refs.length) return;
    const frag = document.createDocumentFragment();
    const toObserve = [];
    let cursor = 0;
    for (const ref of refs) {
      if (ref.index < cursor) continue;
      if (ref.index > cursor) frag.appendChild(document.createTextNode(text.slice(cursor, ref.index)));
      const span = document.createElement("span");
      span.className = "brh-ref";
      span.textContent = ref.raw;
      span.setAttribute("tabindex", "0");
      span.setAttribute("role", "button");
      span.setAttribute("aria-label", "Show " + core.formatReferenceHeading(ref));
      const open = (ev) => {
        ev.preventDefault();
        ev.stopPropagation();
        this.showCard(span, ref);
      };
      span.addEventListener("click", open);
      span.addEventListener("keydown", (ev) => {
        if (ev.key === "Enter" || ev.key === " ") open(ev);
      });
      span.addEventListener("mouseenter", () => {
        window.clearTimeout(this._hoverTimer);
        window.clearTimeout(this._leaveTimer);
        this._hoverTimer = window.setTimeout(() => this.showCard(span, ref), 280);
      });
      span.addEventListener("mouseleave", () => {
        window.clearTimeout(this._hoverTimer);
        this._leaveTimer = window.setTimeout(() => {
          if (this.activeCard && !this.activeCard.matches(":hover") && !span.matches(":hover")) {
            this.closeCard();
          }
        }, 280);
      });
      frag.appendChild(span);
      toObserve.push({ span, ref });
      cursor = ref.index + ref.length;
    }
    if (cursor < text.length) frag.appendChild(document.createTextNode(text.slice(cursor)));
    node.parentNode.replaceChild(frag, node);
    for (const item of toObserve) this.observeRef(item.span, item.ref);
  }

  async showCard(anchor, ref) {
    this.closeCard();
    const card = document.createElement("div");
    card.className = "brh-card";
    card.setAttribute("role", "dialog");
    const title = core.formatReferenceHeading(ref);
    card.setAttribute("aria-label", title);

    const header = card.createDiv({ cls: "brh-card-header" });
    header.createDiv({ cls: "brh-card-title", text: title });
    const closeBtn = header.createEl("button", { cls: "brh-card-close", text: "×", attr: { "aria-label": "Close" } });
    closeBtn.addEventListener("click", (ev) => { ev.stopPropagation(); this.closeCard(); });

    const body = card.createDiv();
    body.createDiv({ cls: "brh-card-note", text: "Looking up the passage…" });

    const actions = card.createDiv({ cls: "brh-card-actions" });

    document.body.appendChild(card);
    this.activeCard = card;
    this.placeCard(card, anchor);

    card.addEventListener("mouseenter", () => window.clearTimeout(this._leaveTimer));
    card.addEventListener("mouseleave", () => {
      this._leaveTimer = window.setTimeout(() => this.closeCard(), 280);
    });

    try {
      const result = await this.loadPassage(ref);
      body.empty();
      if (result.note) body.createEl("p", { cls: "brh-card-note", text: result.note });
      if (result.verses.length) {
        const passage = body.createDiv({ cls: "brh-card-passage" });
        for (const v of result.verses) {
          const line = document.createElement("span");
          const num = document.createElement("span");
          num.className = "brh-verse-num";
          num.textContent = String(v.verse);
          line.appendChild(num);
          line.appendChild(document.createTextNode(v.text));
          passage.appendChild(line);
          passage.appendChild(document.createTextNode("\n\n"));
        }
      } else {
        body.createEl("p", {
          cls: "brh-card-missing",
          text: result.missing || "That passage is not in the vault.",
        });
      }

      const first = ref.ranges[0];
      const blb = ref.blb
        ? (result.moreUrl || core.blbUrl(result.blbVersion || ref.version || "kjv", ref.blb, first.chapter, first.start))
        : "";
      if (result.more && blb) {
        const moreLink = body.createEl("a", {
          cls: "brh-card-more",
          text: "More »",
          href: blb,
          attr: { target: "_blank", rel: "noopener noreferrer" },
        });
        moreLink.addEventListener("click", (ev) => ev.stopPropagation());
      }
      if (result.localPath) {
        const openBtn = actions.createEl("button", { cls: "brh-primary", text: "Open chapter" });
        openBtn.addEventListener("click", (ev) => {
          ev.preventDefault();
          ev.stopPropagation();
          this.app.workspace.openLinkText(result.localPath + "#^v" + first.start, "", true);
          this.closeCard();
        });
      }
      if (blb) {
        const blbBtn = actions.createEl("button", { text: "Open on Blue Letter Bible" });
        blbBtn.addEventListener("click", (ev) => {
          ev.preventDefault();
          ev.stopPropagation();
          window.open(blb);
        });
      }
      this.placeCard(card, anchor);
    } catch (e) {
      console.error("bible-reference-cards", e);
      body.empty();
      body.createEl("p", { cls: "brh-card-missing", text: "Could not load that passage." });
    }
  }

  placeCard(card, anchor) {
    const rect = anchor.getBoundingClientRect();
    const cw = card.offsetWidth || 320;
    const ch = card.offsetHeight || 200;
    let left = rect.left;
    let top = rect.bottom + 8;
    if (left + cw > window.innerWidth - 12) left = Math.max(12, window.innerWidth - cw - 12);
    if (left < 12) left = 12;
    if (top + ch > window.innerHeight - 12) {
      top = rect.top - ch - 8;
      if (top < 12) top = Math.max(12, window.innerHeight - ch - 12);
    }
    card.style.left = Math.round(left) + "px";
    card.style.top = Math.round(top) + "px";
  }

  closeCard() {
    window.clearTimeout(this._hoverTimer);
    window.clearTimeout(this._leaveTimer);
    if (this.activeCard && this.activeCard.parentNode) this.activeCard.parentNode.removeChild(this.activeCard);
    this.activeCard = null;
  }

  availableVersions(bookNum, slug) {
    const folder = `bible/${core.pad2(bookNum)}-${slug}`;
    const af = this.app.vault.getAbstractFileByPath(folder);
    if (!af || !af.children) return [];
    return af.children.filter((c) => c.children).map((c) => c.name.toLowerCase());
  }

  async readChapter(path) {
    if (this.chapterCache.has(path)) return this.chapterCache.get(path);
    const file = this.app.vault.getAbstractFileByPath(path);
    if (!file) {
      this.chapterCache.set(path, null);
      return null;
    }
    const text = await this.app.vault.cachedRead(file);
    this.chapterCache.set(path, text);
    return text;
  }

  pickVersion(requested, available) {
    const req = requested ? requested.toLowerCase() : null;
    const fallback = (this.settings.fallbackVersion || "web").toLowerCase();
    const order = [];
    if (req) order.push(req);
    order.push(fallback, "web", "kjv", "bsb");
    for (const v of order) {
      if (available.includes(v)) return { version: v, usedRequested: !!req && v === req };
    }
    if (available.length) return { version: available[0], usedRequested: false };
    return { version: null, usedRequested: false };
  }

  async loadPassage(ref) {
    const requested = ref.version ? ref.version.toLowerCase() : null;
    const fallback = (this.settings.fallbackVersion || "web").toLowerCase();
    const liveAllowed = !!(this.settings && this.settings.liveBlbFetch === true);
    const namedLive = requested && isLiveBlbVersion(requested) ? requested : null;
    const fallbackLive = !requested && isLiveBlbVersion(fallback) ? fallback : null;
    const liveCode = liveAllowed ? (namedLive || fallbackLive) : null;

    if (liveCode) {
      const live = await this.loadLivePassage(ref, liveCode);
      if (live && live.verses && live.verses.length) return live;
      const local = await this.loadLocalPassage(ref, { ignoreRequested: true });
      const failedName = labelFor(liveCode);
      const shown = local.localVersion ? labelFor(local.localVersion) : "";
      const note = shown
        ? "Could not load the " + failedName + " from Blue Letter Bible. Shown from the " + shown + "."
        : "Could not load the " + failedName + " from Blue Letter Bible.";
      local.note = local.note ? note + " " + local.note : note;
      return local;
    }

    if (namedLive || fallbackLive) {
      const local = await this.loadLocalPassage(ref, { ignoreRequested: true });
      const asked = labelFor(namedLive || fallbackLive);
      const shown = local.verses && local.verses.length && local.localVersion
        ? labelFor(local.localVersion)
        : "";
      const note = shown
        ? asked + " from Blue Letter Bible is turned off (pending their permission). Shown from the " + shown + ". Open the passage on Blue Letter Bible to read it there."
        : asked + " from Blue Letter Bible is turned off (pending their permission). Open the passage on Blue Letter Bible to read it there.";
      local.note = local.note ? note + " " + local.note : note;
      return local;
    }

    return this.loadLocalPassage(ref);
  }

  rememberLive(id, parsed) {
    if (!this.liveCache) this.liveCache = new Map();
    if (this.liveCache.has(id)) this.liveCache.delete(id);
    if (this.liveCache.size >= LIVE_CACHE_MAX) {
      const first = this.liveCache.keys().next().value;
      this.liveCache.delete(first);
    }
    this.liveCache.set(id, parsed);
  }

  async fetchLiveRange(bookName, version, range) {
    const id = blbTooltipId(version, bookName, range);
    if (this.liveCache && this.liveCache.has(id)) return this.liveCache.get(id);
    if (this._inflightFetches && this._inflightFetches.has(id)) {
      return this._inflightFetches.get(id);
    }
    const pending = this._fetchLiveRangeUncached(id);
    if (!this._inflightFetches) this._inflightFetches = new Map();
    this._inflightFetches.set(id, pending);
    try {
      return await pending;
    } finally {
      if (this._inflightFetches) this._inflightFetches.delete(id);
    }
  }

  /**
   * Run one ScriptTagger request at a time. The next request waits until
   * this one finishes, then waits out the minimum gap. Hover and prefetch share it.
   */
  _enqueueBlb(task) {
    const gap = BLB_MIN_INTERVAL_MS;
    const previous = this._blbChain || Promise.resolve();
    const run = previous.then(async () => {
      const wait = Math.max(0, (this._blbNotBefore || 0) - Date.now());
      if (wait) await new Promise((resolve) => setTimeout(resolve, wait));
      try {
        return await task();
      } finally {
        this._blbNotBefore = Date.now() + gap;
      }
    });
    this._blbChain = run.then(() => {}, () => {});
    return run;
  }

  blbUserAgent() {
    const version = this.manifest && this.manifest.version ? this.manifest.version : "1.3.0";
    return "BibleReferenceCards/" + version + " (Obsidian plugin; personal non-commercial Bible study; +https://github.com/DocGRD/obsidian-bible-reference-cards)";
  }

  _fetchLiveRangeUncached(id) {
    return this._enqueueBlb(async () => {
      let parsed;
      try {
        const url = BLB_TOOLTIP_URL + "?id=" + encodeURIComponent(id) + "&style=par&target=true";
        const res = await requestUrl({
          url,
          method: "GET",
          throw: false,
          headers: { "User-Agent": this.blbUserAgent() },
        });
        if (!res || res.status >= 400 || !res.text) {
          parsed = { verses: [], more: false, moreUrl: "", title: "", error: true };
        } else {
          parsed = parseBlbTooltipResponse(res.text);
        }
      } catch (e) {
        parsed = { verses: [], more: false, moreUrl: "", title: "", error: true };
      }
      if (!parsed.error && parsed.verses.length) this.rememberLive(id, parsed);
      return parsed;
    });
  }

  async loadLivePassage(ref, version) {
    const verses = [];
    let more = false;
    let moreUrl = "";
    for (const range of ref.ranges) {
      if (verses.length >= LIVE_VERSE_MAX) {
        more = true;
        break;
      }
      const room = LIVE_VERSE_MAX - verses.length;
      let end = range.end;
      if (!end || end === 999) end = range.start + room - 1;
      else if (end > range.start + room - 1) {
        end = range.start + room - 1;
        more = true;
      }
      const reqRange = { chapter: range.chapter, start: range.start, end };
      let parsed = await this.fetchLiveRange(ref.book, version, reqRange);
      if ((parsed.error || !parsed.verses.length) && end !== range.start) {
        parsed = await this.fetchLiveRange(ref.book, version, { chapter: range.chapter, start: range.start, end: range.start });
      }
      if (parsed.error || !parsed.verses.length) continue;
      for (const v of parsed.verses) {
        if (verses.length >= LIVE_VERSE_MAX) {
          more = true;
          break;
        }
        verses.push(v);
      }
      if (parsed.more) {
        more = true;
        if (parsed.moreUrl) moreUrl = parsed.moreUrl;
      }
    }
    if (!verses.length) return null;
    const first = ref.ranges[0];
    if (!moreUrl) moreUrl = core.blbUrl(version, ref.blb, first.chapter, first.start);
    const credit = labelFor(version) + " text provided by Blue Letter Bible (blueletterbible.org).";
    let note = credit;
    if (more) note += " Showing the first " + verses.length + " verses.";
    return {
      verses,
      localPath: null,
      note,
      missing: "",
      blbVersion: version,
      more,
      moreUrl,
    };
  }

  async loadLocalPassage(ref, opts) {
    const ignoreRequested = opts && opts.ignoreRequested;
    const available = this.availableVersions(ref.num, ref.slug);
    const pick = this.pickVersion(ignoreRequested ? null : ref.version, available);
    const verses = [];
    let localPath = null;
    let note = "";
    let missing = "";

    if (!pick.version) {
      missing = ref.blb
        ? "This passage is not saved in the vault. You can open it on Blue Letter Bible."
        : "This passage is not available in the local Bible notes.";
      return { verses, localPath, note, missing, blbVersion: ref.blb ? (ref.version || "kjv") : null, localVersion: null };
    }

    if (!ignoreRequested && ref.version && !pick.usedRequested) {
      note = "Shown from the " + labelFor(pick.version) + " — " + ref.version.toUpperCase() + " is not in the vault.";
    }

    let shown = 0;
    const MAX = 40;
    for (const range of ref.ranges) {
      const path = core.chapterPath(ref.num, ref.slug, pick.version, range.chapter);
      const md = await this.readChapter(path);
      if (!md) continue;
      if (!localPath) localPath = path;
      const chunk = core.extractVerses(md, range.start, range.end);
      for (const v of chunk) {
        if (shown >= MAX) break;
        verses.push(v);
        shown++;
      }
      if (shown >= MAX) {
        note = (note ? note + " " : "") + "Showing the first " + MAX + " verses. Open the chapter for the rest.";
        break;
      }
    }
    if (!verses.length) {
      missing = "Those verses were not found in the " + labelFor(pick.version) + " chapter note.";
    }
    return { verses, localPath, note, missing, blbVersion: ref.version || pick.version, localVersion: pick.version };
  }
};

module.exports.core = core;

function labelFor(code) {
  const map = {
    web: "World English Bible",
    kjv: "King James Version",
    bsb: "Berean Standard Bible",
    esv: "English Standard Version",
    nasb95: "New American Standard Bible 1995",
    nasb: "New American Standard Bible",
    nkjv: "New King James Version",
  };
  const k = String(code).toLowerCase();
  return map[k] || String(code).toUpperCase();
}

class BRHSettingTab extends PluginSettingTab {
  constructor(app, plugin) {
    super(app, plugin);
    this.plugin = plugin;
  }
  display() {
    const { containerEl } = this;
    containerEl.empty();
    containerEl.createEl("h2", { text: "Bible Reference Cards" });
    containerEl.createEl("p", {
      text: "Book-less references such as 1:17, (3:16), v. 17, or vv. 16-18 use the note's primary book (from the filename or title, then the folder). A book named in a tight list (Rom 5:12; 6:23) stays with that list. If the note has no primary book, they use the most recent book named earlier in the note. If there is no book to go on, they stay unlinked. Times such as 3:16 PM are ignored. A new install uses local WEB, KJV, and BSB notes. Live text from Blue Letter Bible stays off until you turn it on.",
    });
    new Setting(containerEl)
      .setName("Live fetch from Blue Letter Bible")
      .setDesc("Off on a new install. Blue Letter Bible documents ScriptTagger for websites and blogs, not as a general API, and permission for this plugin has been requested but not received. Leave this off on a copy you share. While it is off, cards use local WEB, KJV, or BSB text and still link to the passage on blueletterbible.org. While it is on, ESV, NASB95, and NKJV are fetched on hover, kept only in memory, never saved, and attributed to Blue Letter Bible. Requests are spaced out and identify this plugin.")
      .addToggle((t) => {
        t.setValue(this.plugin.settings.liveBlbFetch === true);
        t.onChange(async (v) => {
          this.plugin.settings.liveBlbFetch = !!v;
          if (!v && this.plugin.liveCache) this.plugin.liveCache.clear();
          this.plugin.applyPrefetchState();
          await this.plugin.saveSettings();
        });
      });
    new Setting(containerEl)
      .setName("Fallback translation")
      .setDesc("Used when a reference does not name a version, or when the named version is not in the vault. WEB, KJV, and BSB are read from this vault. ESV, NASB95, and NKJV are labeled pending permission: they are fetched only when live fetch is on, kept only in memory, and not saved. With live fetch off, those choices still show a local translation and a link to Blue Letter Bible.")
      .addDropdown((d) => {
        d.addOption("web", "WEB — World English Bible");
        d.addOption("kjv", "KJV — King James Version");
        d.addOption("bsb", "BSB — Berean Standard Bible");
        d.addOption("esv", "ESV — English Standard Version (Blue Letter Bible, pending permission)");
        d.addOption("nasb95", "NASB95 — New American Standard Bible 1995 (Blue Letter Bible, pending permission)");
        d.addOption("nkjv", "NKJV — New King James Version (Blue Letter Bible, pending permission)");
        d.setValue(this.plugin.settings.fallbackVersion || "web");
        d.onChange(async (v) => {
          this.plugin.settings.fallbackVersion = v;
          this.plugin.chapterCache.clear();
          if (this.plugin.liveCache) this.plugin.liveCache.clear();
          await this.plugin.saveSettings();
        });
      });
    new Setting(containerEl)
      .setName("Prefetch visible references")
      .setDesc("When live fetch is on and a live translation such as ESV is in use, fetch verses for references on or near the screen so the card is ready when you hover. Kept only in memory, never saved. This does nothing while live fetch is off.")
      .addToggle((t) => {
        t.setValue(this.plugin.settings.prefetchVisible !== false);
        t.onChange(async (v) => {
          this.plugin.setPrefetchEnabled(v);
          await this.plugin.saveSettings();
        });
      });
    const gift = new Setting(containerEl)
      .setName("Give a gift")
      .setDesc("Bible Reference Cards is free and not for sale. It is for personal Bible study.");
    gift.descEl.createEl("div", { cls: "brh-funding" }).createEl("a", {
      text: "If you find this useful, you can give a gift",
      href: FUNDING_URL,
      attr: { target: "_blank", rel: "noopener noreferrer" },
    });
    gift.addButton((button) => {
      button.setButtonText("Give a gift");
      button.onClick(() => {
        window.open(FUNDING_URL);
      });
    });
  }
}
