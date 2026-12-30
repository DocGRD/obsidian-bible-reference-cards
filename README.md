# Bible Reference Cards

Bible references in your notes become hover cards. The plugin is free, for personal Bible study, and not for sale.

A reference such as `John 3:16`, `Rom 5:12; 6:23`, or a lexicon citation such as `Mat.8:8` is underlined. Hover or click it and a card shows the verses. You can open the chapter note in your vault, or open the same passage on [Blue Letter Bible](https://www.blueletterbible.org/).

## Install

Install it yourself for now. A listing in Obsidian's Community Plugin directory may come later.

### Copy the files

1. Create a folder in your vault: `.obsidian/plugins/bible-reference-cards/`.
2. Copy these three files from this repository into that folder:
   - `main.js`
   - `manifest.json`
   - `styles.css`
3. Do not copy a `data.json`. Obsidian creates that file for your own settings. It stays in your vault.
4. Restart Obsidian, or reload community plugins.
5. Open **Settings → Community plugins**, turn off Restricted mode if it is on, and enable **Bible Reference Cards**.

### BRAT

You can also add this repository in [BRAT](https://github.com/TfTHacker/obsidian42-brat):

`https://github.com/DocGRD/obsidian-bible-reference-cards`

In BRAT, run **Add a beta plugin** and paste that URL. BRAT installs from a GitHub release that contains `main.js`, `manifest.json`, and `styles.css`. Until the first release is published, use the copy steps above.

## Translations

### Local text, used by default

WEB (World English Bible), KJV (King James Version), and BSB (Berean Standard Bible) are read from chapter notes in your vault. They are public domain or freely licensed, so those notes can stay on disk. The plugin does not ship the Bible text itself.

A fresh install leaves live fetch **off**. Cards use these local notes. The fallback translation defaults to WEB, then KJV, then BSB, whichever chapter notes you have.

Chapter notes use this path:

```text
bible/<book number>-<slug>/<version>/<slug>-<chapter>.md
```

John is book 43, so John 3 in the World English Bible is `bible/43-john/web/john-003.md`. Version folders are `web`, `kjv`, and `bsb`. Each verse is a bold number, the text, and a block id:

```markdown
**16** For God so loved the world, that he gave his only born Son, that whoever believes in him should not perish, but have eternal life. ^v16
```

**Open chapter** jumps to that block id. If the verses are not in the vault, the card says so and still offers **Open on Blue Letter Bible**.

### Live ESV, NASB95, and NKJV — permission pending

ESV, NASB95, and NKJV can be fetched live from [Blue Letter Bible's ScriptTagger](https://www.blueletterbible.org/webtools/BLB_ScriptTagger.cfm) tooltip. ScriptTagger is documented for websites and blogs. It is not documented as a general API.

Glenn has asked Blue Letter Bible for their blessing to use that tooltip from this plugin, and has not heard back yet.

**Until they reply, leave live fetch off.** That is the default on a new install. Cards then use the local WEB, KJV, or BSB text, and the card includes a link that opens the passage on blueletterbible.org. People installing a public copy should rely on that local text and that link.

The live-fetch code stays in the plugin. Turn it on in **Settings → Bible Reference Cards → Live fetch from Blue Letter Bible** only for a personal vault, and leave it off on any copy you share, until Blue Letter Bible agrees. The ESV, NASB95, and NKJV choices in the fallback list are labeled pending permission. Choosing one while live fetch is off still shows a local translation and the Blue Letter Bible link.

When live fetch is on:

- The text is requested when you hover, kept only in memory, and never written to disk or to `data.json`.
- The card attributes the wording to Blue Letter Bible and links back to the passage on blueletterbible.org.
- ESV, NASB95, and NKJV remain copyrighted by their publishers. This plugin does not store or redistribute those texts.
- Requests are limited to one at a time, with at least half a second between them. Each request sends a User-Agent identifying Bible Reference Cards, its version, and that it is a non-commercial Obsidian plugin for personal Bible study.
- Prefetch can load references on or near the screen ahead of the hover. It pauses while Obsidian is hidden and cancels work for references that scroll away. Prefetch does nothing while live fetch is off.

Blue Letter Bible hosts the passage pages this plugin links to. Thank you to Blue Letter Bible for making Scripture easy to open and study.

## Book-less references

These forms are linked when a book can be determined:

- `1:17` or `1:17-18` (a colon is required; dotted `4.1` is treated as a section number and is not linked)
- `(3:16)`
- `v. 17`, `vv. 16-18`, `verse 5`, `verses 13-15`

**How the book is chosen**

1. **Tight continuation.** If the words immediately before the reference are a named book plus `,`, `;`, `and`, `or`, or `cf.`, that book is used. Example: `Rom 5:12; 6:23` is Romans 5:12 and Romans 6:23.
2. **Primary book of the note.** Otherwise a book-less reference uses the note's own book, taken from the filename (for example `james-001-16-18` or `1-john-002-3-6`), then the first heading, then the folder (`bible-commentary/James`). Frontmatter is not used. In a James commentary note, a later `1:17` is James 1:17 even if a cross-reference such as `Rom 5:3` appears in between.
3. **Most recent named book**, only when the note has no primary book (a multi-book study such as a marriage note). After `## 4. The central text: Ephesians 5:18-33`, a heading `### 5:25` is Ephesians 5:25.
4. If none of those yields a book, the text stays unlinked.

`v.` / `vv.` / `verse` also need a chapter: the last chapter of the chosen book that was already named, or the chapter in the filename or title. Times such as `3:16 PM` are not linked. In reading view, context is taken from the whole note, not only the current section.

A semicolon after a finished range starts a new segment: `Genesis 2:15-25; 3:16-19` is Genesis 2:15-25 and Genesis 3:16-19. After a comma, a bare number is a verse in the same chapter (`Rom 1:16-18, 25`). After a semicolon, a bare number with no colon is a whole chapter (`John 3:16; 4` or `John 3; 4`).

References inside `bible/` chapter notes are left alone, so the Bible text itself is not turned into cards.

## Lexicon and STEPBible citations

Greek lexicon notes often copy STEPBible / Abbott-Smith citations. Those use a short book abbreviation, a dot, and no space: `Mat.8:8`, `Luk.7:7`, `1Co.14:9`, `Jhn.1:1`, `I Jhn.1:10`. The same dotted form works with the other STEP and OSIS abbreviations, including `Mrk`, `Php`, `1Jn`, `Jol`, and `Nam`.

A space after that first citation continues the same book when the next piece is another chapter and verse: `Act.20:4 21:29` is Acts 20:4 and Acts 21:29. A comma plus a bare verse stays in the same chapter: `Php.4:15, 17` and `Jhn.1:1, 14`. Ranges such as `Mat.13:20-23` stay one span. Plain lines such as `Acts 20:4, Acts 21:29, 2 Timothy 4:20` still work.

Under the heading `## Modern Lexicon — Abbott-Smith / TBESG`, until the next `##` heading, Kingdoms citations use Septuagint numbering: `1Ki` is 1 Samuel, `2Ki` is 2 Samuel, `3Ki` is 1 Kings, and `4Ki` is 2 Kings. `Jdth` is Judith. Outside that section, `1Ki` and `2Ki` stay 1 Kings and 2 Kings. An unrecognized numbered abbreviation such as `5Ki.1:1` stays unlinked and does not split into a partial reference.

Apocrypha and LXX books that show up in those notes (`Sir`, `Wis`, `1Ma`, `2Ma`, `3Ma`, and the rest of that set) are linked too. The card uses a matching chapter note when the vault has one. Blue Letter Bible does not host those passage pages, so a missing local text shows a not-available card instead of a dead link. Strong's numbers such as `G5161`, times, and ordinary numbers stay unlinked.

## Settings

**Settings → Bible Reference Cards**

- **Live fetch from Blue Letter Bible** — off by default, and labeled as pending permission.
- **Fallback translation** — WEB, KJV, or BSB from the vault. ESV, NASB95, and NKJV are pending permission and are fetched only when live fetch is on.
- **Prefetch visible references** — applies only while live fetch is on.
- **Give a gift** — this plugin is free and not for sale. If you find it useful, you can give a gift.

The gift link is <https://ko-fi.com/glenndewar>.

## License

[MIT](LICENSE). Copyright (c) 2026 DocGRD. Glenn offers the plugin free of charge for personal Bible study. It is not a product for sale.
