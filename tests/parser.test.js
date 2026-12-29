"use strict";

// Parser tests for Bible Reference Cards. Run from the repo root:
//   node tests/parser.test.js

const assert = require("assert");
const Module = require("module");
const path = require("path");

const origRequire = Module.prototype.require;
Module.prototype.require = function (id) {
  if (id === "obsidian") {
    return {
      Plugin: class Plugin {},
      PluginSettingTab: class PluginSettingTab {},
      Setting: class Setting {},
      Notice: class Notice {},
      requestUrl() { return Promise.resolve({}); },
      MarkdownView: class MarkdownView {},
    };
  }
  return origRequire.apply(this, arguments);
};

const { core } = require(path.join(__dirname, "..", "main.js"));

const NO_PRIMARY = { precedingText: "" };

function parse(text, opts) {
  return core.parseReferences(text, opts || NO_PRIMARY);
}

function galOpts(extra) {
  return Object.assign({
    precedingText: "The fruit of the Spirit (Gal 5:22) is love. ",
  }, extra || {});
}

function rangeText(range) {
  if (range.start === 1 && range.end === 999) return String(range.chapter);
  if (range.start === range.end) return range.chapter + ":" + range.start;
  return range.chapter + ":" + range.start + "-" + range.end;
}

function describe(refs) {
  return refs.map((r) => r.raw + " => " + r.book + " [" + r.ranges.map(rangeText).join(", ") + "]").join(" | ");
}

let passed = 0;

function check(name, fn) {
  try {
    fn();
    passed++;
  } catch (err) {
    console.error("FAIL:", name);
    console.error(err && err.stack ? err.stack : err);
    process.exitCode = 1;
  }
}

function verse(chapter, start, end) {
  return { chapter, start, end: end == null ? start : end };
}

function whole(chapter) {
  return { chapter, start: 1, end: 999 };
}

check("continuation stops before a numbered book", () => {
  const gal = core.lookupBook("Galatians");
  const stopped = core.parseContinuationTail(" and 1 Cor 13, seems", 0, gal, 5);
  assert.deepStrictEqual(stopped.ranges, []);
  assert.strictEqual(stopped.end, 0);

  const semi = core.parseContinuationTail("; 1 Cor 13", 0, gal, 5);
  assert.deepStrictEqual(semi.ranges, []);
  assert.strictEqual(semi.end, 0);

  const comma = core.parseContinuationTail(", 1st Corinthians 13", 0, gal, 5);
  assert.deepStrictEqual(comma.ranges, []);

  const ordinal = core.parseContinuationTail(" cf. 2nd Kings 4", 0, gal, 5);
  assert.deepStrictEqual(ordinal.ranges, []);

  const kept = core.parseContinuationTail(" and 18", 0, gal, 5);
  assert.deepStrictEqual(kept.ranges, [verse(5, 18)]);
  assert.ok(kept.end > 0);
});

check("note sentence: 5:13-14 is Galatians and 1 Cor 13 is its own reference", () => {
  const text = "Love heads the list and, from 5:13-14 and 1 Cor 13, seems to be the root the rest grow out of.";
  const refs = parse(text, galOpts());
  assert.deepStrictEqual(refs.map((r) => r.raw), ["5:13-14", "1 Cor 13"], describe(refs));
  assert.strictEqual(refs[0].book, "Galatians");
  assert.deepStrictEqual(refs[0].ranges, [verse(5, 13, 14)]);
  assert.strictEqual(refs[1].book, "1 Corinthians");
  assert.deepStrictEqual(refs[1].ranges, [whole(13)]);
  assert.strictEqual(text.slice(refs[0].index, refs[0].index + refs[0].length), "5:13-14");
  assert.strictEqual(text.slice(refs[1].index, refs[1].index + refs[1].length), "1 Cor 13");
});

check("same sentence with Gal 5:22 in the same note and no primary book", () => {
  const text = "Gal 5:22. Love heads the list and, from 5:13-14 and 1 Cor 13, seems to be the root.";
  const refs = parse(text);
  assert.deepStrictEqual(refs.map((r) => r.raw), ["Gal 5:22", "5:13-14", "1 Cor 13"], describe(refs));
  assert.strictEqual(refs[1].book, "Galatians");
  assert.deepStrictEqual(refs[1].ranges, [verse(5, 13, 14)]);
  assert.strictEqual(refs[2].book, "1 Corinthians");
});

check("primary book from the folder still fills 5:13-14", () => {
  const primary = core.inferPrimaryBook("notes/Galatians/fruit.md", "# Fruit\n");
  assert.strictEqual(primary.book && primary.book.name, "Galatians");
  const refs = parse("from 5:13-14 and 1 Cor 13", {
    precedingText: "",
    primaryBook: primary.book,
    primaryChapter: primary.chapter,
  });
  assert.deepStrictEqual(refs.map((r) => r.raw), ["5:13-14", "1 Cor 13"], describe(refs));
  assert.strictEqual(refs[0].book, "Galatians");
  assert.strictEqual(refs[1].book, "1 Corinthians");
});

check("separators before a numbered book start a new reference", () => {
  const seps = [" and ", ", ", "; ", " & ", " cf. ", " cf ", " or ", "\nand "];
  for (const sep of seps) {
    const text = "See 5:13-14" + sep + "1 Cor 13 today";
    const refs = parse(text, galOpts());
    assert.deepStrictEqual(refs.map((r) => r.raw), ["5:13-14", "1 Cor 13"], sep + " => " + describe(refs));
    assert.strictEqual(refs[0].book, "Galatians");
    assert.deepStrictEqual(refs[0].ranges, [verse(5, 13, 14)]);
    assert.strictEqual(refs[1].book, "1 Corinthians");
    assert.deepStrictEqual(refs[1].ranges, [whole(13)]);
  }
});

check("numbered books, full names, abbreviations, ordinals, and Roman numerals", () => {
  const cases = [
    ["1 Sam 17", "1 Samuel", 17],
    ["2 Sam 7", "2 Samuel", 7],
    ["1 Samuel 17", "1 Samuel", 17],
    ["2 Samuel 7", "2 Samuel", 7],
    ["I Sam 17", "1 Samuel", 17],
    ["II Sam 7", "2 Samuel", 7],
    ["1st Samuel 17", "1 Samuel", 17],
    ["2nd Samuel 7", "2 Samuel", 7],
    ["1 Kgs 18", "1 Kings", 18],
    ["2 Kgs 5", "2 Kings", 5],
    ["1 Kings 18", "1 Kings", 18],
    ["I Kgs 8", "1 Kings", 8],
    ["II Kings 5", "2 Kings", 5],
    ["1st Kings 18", "1 Kings", 18],
    ["1 Chr 16", "1 Chronicles", 16],
    ["2 Chr 7", "2 Chronicles", 7],
    ["1 Chronicles 16", "1 Chronicles", 16],
    ["I Chron 16", "1 Chronicles", 16],
    ["II Chron 7", "2 Chronicles", 7],
    ["1 Thess 4", "1 Thessalonians", 4],
    ["2 Thess 2", "2 Thessalonians", 2],
    ["1 Thessalonians 4", "1 Thessalonians", 4],
    ["I Thess 4", "1 Thessalonians", 4],
    ["2nd Thessalonians 2", "2 Thessalonians", 2],
    ["1 Tim 3", "1 Timothy", 3],
    ["2 Tim 3", "2 Timothy", 3],
    ["1 Timothy 3", "1 Timothy", 3],
    ["II Tim 3", "2 Timothy", 3],
    ["1st Timothy 3", "1 Timothy", 3],
    ["1 Pet 2", "1 Peter", 2],
    ["2 Pet 3", "2 Peter", 3],
    ["I Pet 2", "1 Peter", 2],
    ["II Peter 3", "2 Peter", 3],
    ["1st Peter 2", "1 Peter", 2],
    ["1 Cor 13", "1 Corinthians", 13],
    ["2 Cor 5", "2 Corinthians", 5],
    ["1 Corinthians 13", "1 Corinthians", 13],
    ["2 Corinthians 5", "2 Corinthians", 5],
    ["I Cor 13", "1 Corinthians", 13],
    ["II Cor 5", "2 Corinthians", 5],
    ["1st Corinthians 13", "1 Corinthians", 13],
    ["2nd Corinthians 5", "2 Corinthians", 5],
    ["1 Cor. 13", "1 Corinthians", 13],
    ["1  Cor  13", "1 Corinthians", 13],
    ["1Cor 13", "1 Corinthians", 13],
    ["1 John 4", "1 John", 4],
    ["2 John 1", "2 John", 1],
    ["3 John 1", "3 John", 1],
    ["I John 4", "1 John", 4],
    ["II John 1", "2 John", 1],
    ["III John 1", "3 John", 1],
    ["1st John 4", "1 John", 4],
    ["2nd John 1", "2 John", 1],
    ["3rd John 1", "3 John", 1],
    ["1 Jn 4", "1 John", 4],
    ["2 Jn 1", "2 John", 1],
    ["3 Jn 1", "3 John", 1],
  ];
  const seps = [" and ", ", ", "; ", " & ", " cf. ", " or "];
  for (const [written, book, chapter] of cases) {
    for (const sep of seps) {
      const text = "Gal 5:22" + sep + written + " next";
      const refs = parse(text);
      assert.strictEqual(refs.length, 2, describe(refs) + " :: " + JSON.stringify(text));
      assert.strictEqual(refs[0].raw, "Gal 5:22", describe(refs));
      assert.strictEqual(refs[0].book, "Galatians");
      assert.deepStrictEqual(refs[0].ranges, [verse(5, 22)]);
      assert.strictEqual(refs[1].book, book, describe(refs) + " :: " + written);
      assert.deepStrictEqual(refs[1].ranges, [whole(chapter)], describe(refs));
      assert.ok(refs[1].raw.replace(/\s+/g, " ").startsWith(written.replace(/\s+/g, " ").replace(/\.$/, "")) || refs[1].raw.replace(/\./g, "").replace(/\s+/g, " ").includes(String(chapter)), describe(refs));
    }
  }
});

check("every numbered-book alias survives and/comma/semicolon/&/cf./or", () => {
  const seps = [" and ", ", ", "; ", " & ", " cf. ", " or "];
  for (const [name, , , , maxCh, aliases] of core.BOOKS) {
    if (!/^[123]\s/.test(name)) continue;
    const chapter = 1;
    assert.ok(chapter <= maxCh, name);
    const forms = [name, ...aliases];
    for (const form of forms) {
      for (const sep of seps) {
        const text = "Rom 8:28" + sep + form + " " + chapter;
        const refs = parse(text);
        assert.strictEqual(refs.length, 2, describe(refs) + " :: " + JSON.stringify(text));
        assert.strictEqual(refs[0].book, "Romans", describe(refs));
        assert.deepStrictEqual(refs[0].ranges, [verse(8, 28)], describe(refs) + " :: " + JSON.stringify(text));
        assert.strictEqual(refs[1].book, name, describe(refs) + " :: " + JSON.stringify(text));
        assert.deepStrictEqual(refs[1].ranges, [whole(chapter)], describe(refs));
      }
    }
  }
});

check("legitimate continuations stay one reference", () => {
  const cases = [
    ["John 3:16 and 18", "John", [verse(3, 16), verse(3, 18)]],
    ["Rom 1:16, 17", "Romans", [verse(1, 16), verse(1, 17)]],
    ["Gal 5:13-14, 22", "Galatians", [verse(5, 13, 14), verse(5, 22)]],
    ["Gal 5:13-14, 22-23", "Galatians", [verse(5, 13, 14), verse(5, 22, 23)]],
    ["1 Cor 13:4 and 7", "1 Corinthians", [verse(13, 4), verse(13, 7)]],
    ["1 Cor 13:4 and 1", "1 Corinthians", [verse(13, 4), verse(13, 1)]],
    ["John 3:16 and 1", "John", [verse(3, 16), verse(3, 1)]],
    ["John 3:16, 1.", "John", [verse(3, 16), verse(3, 1)]],
    ["Rom 1:16, 1-3", "Romans", [verse(1, 16), verse(1, 1, 3)]],
    ["5:13-14 and 1", "Galatians", [verse(5, 13, 14), verse(5, 1)]],
    ["5:13-14 and 6:1", "Galatians", [verse(5, 13, 14), verse(6, 1)]],
    ["Rom 5:12; 6:23", "Romans", [verse(5, 12), verse(6, 23)]],
    ["John 3:16; 4", "John", [verse(3, 16), whole(4)]],
    ["John 3; 4", "John", [whole(3), whole(4)]],
    ["Genesis 2:15-25; 3:16-19", "Genesis", [verse(2, 15, 25), verse(3, 16, 19)]],
    ["1 Cor 13; 14", "1 Corinthians", [whole(13), whole(14)]],
    ["1 Cor 13:4-7", "1 Corinthians", [verse(13, 4, 7)]],
    ["John 3:16 or 18", "John", [verse(3, 16), verse(3, 18)]],
    ["Ps 23:1, 2", "Psalms", [verse(23, 1), verse(23, 2)]],
  ];
  for (const [text, book, ranges] of cases) {
    const opts = text.startsWith("5:") ? galOpts() : NO_PRIMARY;
    const refs = parse(text, opts);
    assert.strictEqual(refs.length, 1, describe(refs) + " :: " + text);
    assert.strictEqual(refs[0].raw, text.replace(/\.$/, "") === text ? text : refs[0].raw);
    assert.strictEqual(refs[0].book, book, describe(refs));
    assert.deepStrictEqual(refs[0].ranges, ranges, text + " => " + describe(refs));
    if (!text.endsWith(".")) assert.strictEqual(refs[0].raw, text, describe(refs));
  }
});

check("verse 1 followed by a period stays a continuation", () => {
  const refs = parse("John 3:16, 1.", NO_PRIMARY);
  assert.strictEqual(refs.length, 1, describe(refs));
  assert.strictEqual(refs[0].raw, "John 3:16, 1");
  assert.deepStrictEqual(refs[0].ranges, [verse(3, 16), verse(3, 1)]);
});

check("a numbered book with a verse is not swallowed and not split into a bare chapter", () => {
  const refs = parse("Gal 5:22 and 1 Cor 13:4-7 and 1 John 1:9");
  assert.deepStrictEqual(refs.map((r) => r.raw), ["Gal 5:22", "1 Cor 13:4-7", "1 John 1:9"], describe(refs));
  assert.deepStrictEqual(refs[1].ranges, [verse(13, 4, 7)]);
  assert.strictEqual(refs[1].book, "1 Corinthians");
  assert.deepStrictEqual(refs[2].ranges, [verse(1, 9)]);
  assert.strictEqual(refs[2].book, "1 John");
});

check("1 Cor 13:4 and 7 is not treated as a whole chapter", () => {
  const refs = parse("1 Cor 13:4 and 7");
  assert.strictEqual(refs.length, 1, describe(refs));
  assert.strictEqual(refs[0].raw, "1 Cor 13:4 and 7");
  assert.deepStrictEqual(refs[0].ranges, [verse(13, 4), verse(13, 7)]);
});

check("chapter:verse after a numbered chapter stays with that book", () => {
  const refs = parse("1 Cor 13; 4:5");
  assert.deepStrictEqual(refs.map((r) => r.raw), ["1 Cor 13", "4:5"], describe(refs));
  assert.strictEqual(refs[0].book, "1 Corinthians");
  assert.deepStrictEqual(refs[0].ranges, [whole(13)]);
  assert.strictEqual(refs[1].book, "1 Corinthians");
  assert.deepStrictEqual(refs[1].ranges, [verse(4, 5)]);
});

check("two numbered chapters in a row", () => {
  const refs = parse("from 5:13-14, 22 and 1 Cor 13 and 1 John 4", galOpts());
  assert.deepStrictEqual(refs.map((r) => r.raw), ["5:13-14, 22", "1 Cor 13", "1 John 4"], describe(refs));
  assert.strictEqual(refs[0].book, "Galatians");
  assert.deepStrictEqual(refs[0].ranges, [verse(5, 13, 14), verse(5, 22)]);
  assert.strictEqual(refs[1].book, "1 Corinthians");
  assert.strictEqual(refs[2].book, "1 John");
});

check("unnumbered bare chapters and non-references stay unlinked", () => {
  assert.deepStrictEqual(parse("Mark 2 and James 1").map((r) => r.raw), []);
  assert.deepStrictEqual(parse("See John 3 tomorrow").map((r) => r.raw), []);
  assert.deepStrictEqual(parse("Jude 1 and Philemon 1").map((r) => r.raw), []);
  assert.deepStrictEqual(parse("1 Cor 99").map((r) => r.raw), []);
  assert.deepStrictEqual(parse("2 John 2").map((r) => r.raw), []);
  assert.deepStrictEqual(parse("Meet at 3:16 PM near 4.1").map((r) => r.raw), []);
  const timed = parse("Meet at 3:16 PM and read 1 Cor 13");
  assert.deepStrictEqual(timed.map((r) => r.raw), ["1 Cor 13"], describe(timed));
});

check("primary book still beats an intervening cross-reference", () => {
  const james = core.inferPrimaryBook("bible-commentary/James/james-001.md", "");
  assert.strictEqual(james.book && james.book.name, "James");
  const refs = parse("Rom 5:3 is a cross reference, then 1:17.", {
    precedingText: "",
    primaryBook: james.book,
    primaryChapter: james.chapter,
  });
  assert.deepStrictEqual(refs.map((r) => r.raw), ["Rom 5:3", "1:17"], describe(refs));
  assert.strictEqual(refs[1].book, "James");
  assert.deepStrictEqual(refs[1].ranges, [verse(1, 17)]);
});

check("verse form and version suffixes still attach", () => {
  const james = core.lookupBook("James");
  const verses = parse("see v. 17 and vv. 16-18", {
    precedingText: "",
    primaryBook: james,
    primaryChapter: 1,
  });
  assert.deepStrictEqual(verses.map((r) => r.raw), ["v. 17", "vv. 16-18"], describe(verses));
  assert.deepStrictEqual(verses[0].ranges, [verse(1, 17)]);
  assert.deepStrictEqual(verses[1].ranges, [verse(1, 16, 18)]);

  const named = parse("John 3:16 NIV");
  assert.strictEqual(named.length, 1);
  assert.strictEqual(named[0].raw, "John 3:16 NIV");
  assert.strictEqual(named[0].version, "NIV");

  const chapter = parse("1 Cor 13 ESV");
  assert.strictEqual(chapter.length, 1, describe(chapter));
  assert.strictEqual(chapter[0].raw, "1 Cor 13 ESV");
  assert.strictEqual(chapter[0].version, "ESV");
  assert.deepStrictEqual(chapter[0].ranges, [whole(13)]);

  const paren = parse("1 Cor 13 (ESV)");
  assert.strictEqual(paren[0].raw, "1 Cor 13 (ESV)");
  assert.strictEqual(paren[0].version, "ESV");
});

check("card heading uses the resolved book, chapter, and verses", () => {
  const sentence = "Love heads the list and, from 5:13-14 and 1 Cor 13, seems to be the root.";
  const refs = parse(sentence, galOpts());
  assert.strictEqual(core.formatReferenceHeading(refs[0]), "Galatians 5:13-14");
  assert.notStrictEqual(core.formatReferenceHeading(refs[0]), refs[0].raw);
  assert.strictEqual(core.formatReferenceHeading(refs[1]), "1 Corinthians 13");

  const cases = [
    ["John 3:16 and 18", "John 3:16; John 3:18"],
    ["Rom 1:16, 17", "Romans 1:16; Romans 1:17"],
    ["Gal 5:13-14, 22", "Galatians 5:13-14; Galatians 5:22"],
    ["1 Cor 13:4 and 7", "1 Corinthians 13:4; 1 Corinthians 13:7"],
    ["John 3:16; 4", "John 3:16; John 4"],
    ["John 3; 4", "John 3; John 4"],
    ["Genesis 2:15-25; 3:16-19", "Genesis 2:15-25; Genesis 3:16-19"],
    ["1 Cor 13; 14", "1 Corinthians 13; 1 Corinthians 14"],
    ["Gen 1:1-2:3", "Genesis 1:1-2:3"],
    ["Ps 23:1, 2", "Psalms 23:1; Psalms 23:2"],
    ["John 3:16 NIV", "John 3:16 NIV"],
    ["1 Cor 13 ESV", "1 Corinthians 13 ESV"],
  ];
  for (const [text, heading] of cases) {
    const found = parse(text);
    assert.strictEqual(found.length, 1, describe(found) + " :: " + text);
    assert.strictEqual(core.formatReferenceHeading(found[0]), heading, describe(found));
  }

  const bookless = parse("5:13-14 and 6:1", galOpts());
  assert.strictEqual(bookless.length, 1, describe(bookless));
  assert.strictEqual(core.formatReferenceHeading(bookless[0]), "Galatians 5:13-14; Galatians 6:1");

  const james = core.lookupBook("James");
  const verseForm = parse("v. 17 and vv. 16-18", {
    precedingText: "",
    primaryBook: james,
    primaryChapter: 1,
  });
  assert.deepStrictEqual(verseForm.map((r) => core.formatReferenceHeading(r)), [
    "James 1:17",
    "James 1:16-18",
  ], describe(verseForm));
});

check("STEPBible dotted citations from Greek lexicon notes", () => {
  const samples = [
    [" **Trophimus**: Act.20:4 21:29, 2Ti.4:20.†", [
      ["Act.20:4 21:29", "Acts", [verse(20, 4), verse(21, 29)]],
      ["2Ti.4:20", "2 Timothy", [verse(4, 20)]],
    ]],
    ["__1. **a word**, ...: Mat.8:8, Luk.7:7, 1Co.14:9, 19 Heb.12:19, al.", [
      ["Mat.8:8", "Matthew", [verse(8, 8)]],
      ["Luk.7:7", "Luke", [verse(7, 7)]],
      ["1Co.14:9, 19", "1 Corinthians", [verse(14, 9), verse(14, 19)]],
      ["Heb.12:19", "Hebrews", [verse(12, 19)]],
    ]],
    [" __2. **a saying, statement, declaration**: Mat.19:22 (T om.), Mrk.5:36 7:29, Luk.1:29, Jhn.2:22 6:60, Act.7:29, al.; with genitive attrib., Act.13:15, Rom.9:9, Heb.7:28, al.", [
      ["Mat.19:22", "Matthew", [verse(19, 22)]],
      ["Mrk.5:36 7:29", "Mark", [verse(5, 36), verse(7, 29)]],
      ["Luk.1:29", "Luke", [verse(1, 29)]],
      ["Jhn.2:22 6:60", "John", [verse(2, 22), verse(6, 60)]],
      ["Act.7:29", "Acts", [verse(7, 29)]],
      ["Act.13:15", "Acts", [verse(13, 15)]],
      ["Rom.9:9", "Romans", [verse(9, 9)]],
      ["Heb.7:28", "Hebrews", [verse(7, 28)]],
    ]],
    [" esp. of Christian doctrine: Mat.13:20-23, Mrk.4:14-20 8:32, Luk.1:2, ... 1Co.14:36, I Jhn.1:10, Rev.6:9, al.", [
      ["Mat.13:20-23", "Matthew", [verse(13, 20, 23)]],
      ["Mrk.4:14-20 8:32", "Mark", [verse(4, 14, 20), verse(8, 32)]],
      ["Luk.1:2", "Luke", [verse(1, 2)]],
      ["1Co.14:36", "1 Corinthians", [verse(14, 36)]],
      ["I Jhn.1:10", "1 John", [verse(1, 10)]],
      ["Rev.6:9", "Revelation", [verse(6, 9)]],
    ]],
    [" (b) **reckoning**: Php.4:15, 17; ... Mat.18:23 25:19; ...", [
      ["Php.4:15, 17", "Philippians", [verse(4, 15), verse(4, 17)]],
      ["Mat.18:23 25:19", "Matthew", [verse(18, 23), verse(25, 19)]],
    ]],
    [" pl. (1Ma.7:33, al.), Luk.1:4.", [
      ["1Ma.7:33", "1 Maccabees", [verse(7, 33)]],
      ["Luk.1:4", "Luke", [verse(1, 4)]],
    ]],
    [" III. ὁ λ., the Divine **Word** or **Logos**: Jhn.1:1, 14; τ. ζωῆς, 1Jn.1:1; ... Rev.19:13", [
      ["Jhn.1:1, 14", "John", [verse(1, 1), verse(1, 14)]],
      ["1Jn.1:1", "1 John", [verse(1, 1)]],
      ["Rev.19:13", "Revelation", [verse(19, 13)]],
    ]],
  ];
  for (const [text, expected] of samples) {
    const refs = parse(text);
    assert.deepStrictEqual(refs.map((r) => r.raw), expected.map((e) => e[0]), describe(refs) + " :: " + text);
    expected.forEach((item, i) => {
      assert.strictEqual(refs[i].book, item[1], describe(refs) + " :: " + text);
      assert.deepStrictEqual(refs[i].ranges, item[2], describe(refs) + " :: " + text);
      assert.strictEqual(text.slice(refs[i].index, refs[i].index + refs[i].length), item[0]);
    });
  }
});

check("STEP and OSIS abbreviations, Roman I Jhn, and spaced dotted forms", () => {
  const cases = [
    ["Mat.8:8", "Matthew", [verse(8, 8)]],
    ["Mrk.5:36", "Mark", [verse(5, 36)]],
    ["Luk.7:7", "Luke", [verse(7, 7)]],
    ["Jhn.2:22", "John", [verse(2, 22)]],
    ["Act.20:4", "Acts", [verse(20, 4)]],
    ["1Co.14:9", "1 Corinthians", [verse(14, 9)]],
    ["2Co.5:17", "2 Corinthians", [verse(5, 17)]],
    ["Php.4:15", "Philippians", [verse(4, 15)]],
    ["1Ti.4:12", "1 Timothy", [verse(4, 12)]],
    ["2Ti.4:20", "2 Timothy", [verse(4, 20)]],
    ["1Pe.2:9", "1 Peter", [verse(2, 9)]],
    ["1Jn.1:1", "1 John", [verse(1, 1)]],
    ["1Jo.1:5", "1 John", [verse(1, 5)]],
    ["1John.1:1", "1 John", [verse(1, 1)]],
    ["I Jhn.1:10", "1 John", [verse(1, 10)]],
    ["I Jhn 1:10", "1 John", [verse(1, 10)]],
    ["Psa.23:1", "Psalms", [verse(23, 1)]],
    ["Pro.3:5", "Proverbs", [verse(3, 5)]],
    ["Eze.36:26", "Ezekiel", [verse(36, 26)]],
    ["Ezk.36:26", "Ezekiel", [verse(36, 26)]],
    ["Deu.6:4", "Deuteronomy", [verse(6, 4)]],
    ["Jol.2:28", "Joel", [verse(2, 28)]],
    ["Nam.1:1", "Nahum", [verse(1, 1)]],
    ["Rut.1:16", "Ruth", [verse(1, 16)]],
    ["Mat. 8:8", "Matthew", [verse(8, 8)]],
    ["Mat 8:8", "Matthew", [verse(8, 8)]],
    ["Sir.42:14", "Sirach", [verse(42, 14)]],
    ["Wis.6:18", "Wisdom", [verse(6, 18)]],
    ["2Ma.7:20", "2 Maccabees", [verse(7, 20)]],
    ["3Ma.5:44", "3 Maccabees", [verse(5, 44)]],
    ["Tob.12:13", "Tobit", [verse(12, 13)]],
  ];
  for (const [text, book, ranges] of cases) {
    const refs = parse(text);
    assert.strictEqual(refs.length, 1, describe(refs) + " :: " + text);
    assert.strictEqual(refs[0].book, book, describe(refs) + " :: " + text);
    assert.deepStrictEqual(refs[0].ranges, ranges, describe(refs) + " :: " + text);
  }
  assert.strictEqual(core.lookupBook("I Jhn").name, "1 John");
  assert.strictEqual(core.lookupBook("Sir").blb, "");
  assert.ok(core.lookupBook("John").blb);
});

check("STEP citations do not swallow the next book or invent false positives", () => {
  const seenIn = parse("Acts 20:4, Acts 21:29, 2 Timothy 4:20");
  assert.deepStrictEqual(seenIn.map((r) => r.raw), ["Acts 20:4", "Acts 21:29", "2 Timothy 4:20"], describe(seenIn));

  const nextBook = parse("Act.20:4 2Ti.4:20");
  assert.deepStrictEqual(nextBook.map((r) => r.raw), ["Act.20:4", "2Ti.4:20"], describe(nextBook));
  assert.strictEqual(nextBook[1].book, "2 Timothy");

  const numbered = parse("Mat.8:8, 1Co.14:9");
  assert.deepStrictEqual(numbered.map((r) => r.raw), ["Mat.8:8", "1Co.14:9"], describe(numbered));
  assert.strictEqual(numbered[1].book, "1 Corinthians");

  assert.deepStrictEqual(parse("G5161").map((r) => r.raw), []);
  assert.deepStrictEqual(parse("Strong G3056 and G26").map((r) => r.raw), []);
  assert.deepStrictEqual(parse("Meet at 3:16 PM").map((r) => r.raw), []);
  assert.deepStrictEqual(parse("Mat8:8").map((r) => r.raw), []);
  assert.deepStrictEqual(parse("see section 4.1 and item 19").map((r) => r.raw), []);
  assert.deepStrictEqual(parse("λόγος in Jhn.1:1").map((r) => r.raw), ["Jhn.1:1"]);
  assert.deepStrictEqual(parse("man.1:1 and bar.2:2").map((r) => r.raw), []);
});

check("STEP card headings use the resolved book, chapter, and verse", () => {
  const refs = parse("Act.20:4 21:29, 2Ti.4:20");
  assert.strictEqual(core.formatReferenceHeading(refs[0]), "Acts 20:4; Acts 21:29");
  assert.strictEqual(core.formatReferenceHeading(refs[1]), "2 Timothy 4:20");
  assert.strictEqual(core.formatReferenceHeading(parse("I Jhn.1:10")[0]), "1 John 1:10");
  assert.strictEqual(core.formatReferenceHeading(parse("Sir.42:14")[0]), "Sirach 42:14");
  assert.strictEqual(core.formatReferenceHeading(parse("Php.4:15, 17")[0]), "Philippians 4:15; Philippians 4:17");
  assert.strictEqual(core.formatReferenceHeading(parse("Mat.13:20-23")[0]), "Matthew 13:20-23");
});

check("primary book still beats a STEP cross-reference", () => {
  const james = core.inferPrimaryBook("bible-commentary/James/james-001.md", "");
  const refs = parse("Rom.5:3 is a cross reference, then 1:17.", {
    precedingText: "",
    primaryBook: james.book,
    primaryChapter: james.chapter,
  });
  assert.deepStrictEqual(refs.map((r) => r.raw), ["Rom.5:3", "1:17"], describe(refs));
  assert.strictEqual(refs[1].book, "James");
});

const LEXICON_HEADING = "## Modern Lexicon — Abbott-Smith / TBESG\n";

function parseLexicon(text, extraPreceding) {
  return parse(text, {
    precedingText: LEXICON_HEADING + (extraPreceding || ""),
  });
}

check("lexicon sections use Septuagint Kingdoms numbering", () => {
  const samples = [
    ["[but in LXX (Lev.26:30, Num.14:29, 32-33, 1Ki.17:46, Isa.66:24*)", [
      ["Lev.26:30", "Leviticus", [verse(26, 30)]],
      ["Num.14:29, 32-33", "Numbers", [verse(14, 29), verse(14, 32, 33)]],
      ["1Ki.17:46", "1 Samuel", [verse(17, 46)]],
      ["Isa.66:24", "Isaiah", [verse(66, 24)]],
    ]],
    ["Jezebel (3Ki.16:31, al.)", [
      ["3Ki.16:31", "1 Kings", [verse(16, 31)]],
    ]],
    ["3Ki.19:13 19:19, 4Ki.2:8 2:13-14", [
      ["3Ki.19:13 19:19", "1 Kings", [verse(19, 13), verse(19, 19)]],
      ["4Ki.2:8 2:13-14", "2 Kings", [verse(2, 8), verse(2, 13, 14)]],
    ]],
    ["Jdth.9:2, 4 13:16", [
      ["Jdth.9:2, 4 13:16", "Judith", [verse(9, 2), verse(9, 4), verse(13, 16)]],
    ]],
    ["2Ki.7:23, 3Ki.16:31 16:32, 4Ki.5:14, Jdth.12:7", [
      ["2Ki.7:23", "2 Samuel", [verse(7, 23)]],
      ["3Ki.16:31 16:32", "1 Kings", [verse(16, 31), verse(16, 32)]],
      ["4Ki.5:14", "2 Kings", [verse(5, 14)]],
      ["Jdth.12:7", "Judith", [verse(12, 7)]],
    ]],
  ];
  for (const [text, expected] of samples) {
    const refs = parseLexicon(text);
    assert.deepStrictEqual(refs.map((r) => r.raw), expected.map((e) => e[0]), describe(refs) + " :: " + text);
    expected.forEach((item, i) => {
      assert.strictEqual(refs[i].book, item[1], describe(refs) + " :: " + text);
      assert.deepStrictEqual(refs[i].ranges, item[2], describe(refs) + " :: " + text);
    });
  }
  assert.strictEqual(core.formatReferenceHeading(parseLexicon("1Ki.17:46")[0]), "1 Samuel 17:46");
  assert.strictEqual(core.formatReferenceHeading(parseLexicon("3Ki.16:31")[0]), "1 Kings 16:31");
  assert.strictEqual(core.inLexiconSection(LEXICON_HEADING + "### Sense\n1Ki.17:46", LEXICON_HEADING.length + 10), true);
});

check("ordinary notes keep Protestant 1Ki/2Ki and do not split unknown numbered abbreviations", () => {
  const kings = parse("1Ki.17:46 and 2Ki.7:23 and 1 Kings 17:46");
  assert.deepStrictEqual(kings.map((r) => r.book), ["1 Kings", "2 Kings", "1 Kings"], describe(kings));

  const afterSection = parse("1Ki.17:46", {
    precedingText: LEXICON_HEADING + "lexicon line\n## Seen in\n",
  });
  assert.strictEqual(afterSection.length, 1, describe(afterSection));
  assert.strictEqual(afterSection[0].book, "1 Kings");

  assert.deepStrictEqual(parse("3Ki.16:31").map((r) => r.raw), []);
  assert.deepStrictEqual(parse("4Ki.2:8").map((r) => r.raw), []);

  const outside = parse("2Ki.7:23, 3Ki.16:31 16:32, 4Ki.5:14, Jdth.12:7");
  assert.deepStrictEqual(outside.map((r) => r.raw), ["2Ki.7:23", "Jdth.12:7"], describe(outside));
  assert.strictEqual(outside[0].book, "2 Kings");
  assert.deepStrictEqual(outside[0].ranges, [verse(7, 23)]);
  assert.strictEqual(outside[1].book, "Judith");

  const unknown = parse("Mat.8:8, 5Ki.1:1 1:2, Luk.1:4");
  assert.deepStrictEqual(unknown.map((r) => r.raw), ["Mat.8:8", "Luk.1:4"], describe(unknown));
  assert.strictEqual(unknown[0].book, "Matthew");
  assert.deepStrictEqual(unknown[0].ranges, [verse(8, 8)]);
  assert.strictEqual(unknown[1].book, "Luke");

  const seenIn = parse("Acts 20:4, Acts 21:29, 2 Timothy 4:20");
  assert.deepStrictEqual(seenIn.map((r) => r.raw), ["Acts 20:4", "Acts 21:29", "2 Timothy 4:20"], describe(seenIn));

  const comma = parse("1Co.14:9, 19 Heb.12:19");
  assert.deepStrictEqual(comma.map((r) => r.raw), ["1Co.14:9, 19", "Heb.12:19"], describe(comma));
});

check("manifest version", () => {
  const manifest = require(path.join(__dirname, "..", "manifest.json"));
  assert.strictEqual(manifest.version, "1.3.0");
});

if (process.exitCode) {
  console.error("Some parser tests failed.");
} else {
  console.log("ok " + passed + " parser tests");
}
