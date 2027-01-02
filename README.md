# Fretboard Lab

A standalone, installable guitar theory practice app for iPhone and Mac. No account, microphone, subscriptions, or server required.

## Version 1.4.0 — streamlined learning

Four navigation tabs remain. Practice starts with Daily practice, Custom practice and Speed challenge; the previous targeted drills live under Focused practice. Explore has five modes (Notes, Scales, Chords, CAGED, Triads) and contextual tools instead of separate pages. Progress details expand when needed. The version appears at the bottom of Progress.

- 30/60/120-second speed challenges score only submitted answers.
- Custom quizzes default to multiple choice, with optional mixed fret taps and applied diagrams where a lesson supports them. Daily practice prioritizes due concepts and weak skills and includes up to two exact recent mistakes.
- CAGED overlay, five-position pentatonic walkthroughs, major/minor inversions and nearby triad transitions use the same visual language as lessons.
- The chord builder is an unscored pitch-class exercise, not a fingering or audio validator.

## Practice
Eight units: fretboard notes, intervals, chord construction, barre chords, CAGED, triads, scales and harmony. Daily mixed drills emphasize weaker skills, and missed questions remain in review until answered correctly twice. Explore shows notes, intervals, chord tones and movable chord shapes.

- **Custom quizzes:** select any of the eight units or individual lessons and set 5, 10, 20, or 30 questions. Results count toward existing progress and review.
- **Lesson quizzes:** ten new questions for each of 32 lessons. The pentatonic lesson covers formulas, ascending and descending sequences, five interactive positions, chord tones and improvisation.
- **Adaptive practice:** prioritizes your recent concept-level misses.
- **Interval trainer:** mixed, same-string, cross-string, note naming, and tap-to-find-fret drills with interval filters.
- **Spaced review:** each practiced concept returns after 1, 3, 7, 14, and 30 days as you answer correctly on review days; a miss resets the schedule and makes it due today.
- **Result review:** every scored session ends with a question-by-question breakdown — prompt, your answer, the correct answer, and a short worked explanation (including the fretboard for tap questions). Filter to missed questions only, or retry the exact missed set with normal scoring.
- **Progress page:** weekly practice activity, a consecutive practice-day streak (separate from your best correct-answer streak), overall and per-unit accuracy, per-skill statistics, interval accuracy, and links to due review and weak skills. Import/export backup is preserved.
- **Reliability:** progress saves are checked on every write — a visible status banner appears if browser storage fails, and export always uses the latest in-memory progress. Backups are deeply validated (dates, counters, review payloads, skill/interval records) and malformed imports are rejected without touching existing progress.

Theory answers use context-aware spelling: chord and scale questions name degrees correctly (for example G major's 7th is F♯, C♯ major's 3rd is E♯, B sus4 is B–E–F♯). Pitch-only questions accept enharmonic equivalents and never offer pitch-equivalent duplicate options.

## Device layouts
The same URL automatically switches between touch-friendly phone navigation and a desktop sidebar with wider fretboards and side-by-side lessons. No separate installation or URL is needed.

## Install
Open the GitHub Pages URL in Safari on iPhone, then Share → Add to Home Screen. On supported macOS Safari use File → Add to Dock. Offline use is available after the first successful online load.

Progress is saved locally to each browser/device. Use Progress → Export backup and Import backup to transfer it manually. No automatic cloud sync.

## Development
Static HTML, CSS and JavaScript, no dependency installation or build required. Serve the directory over HTTP locally, or enable GitHub Pages on the main branch root. For changes to cached assets, bump the cache name in `sw.js` **and** the `?v=` asset versions in `index.html` so the release stays coherent across updates.

Run the regression suite with any recent Node.js:

```sh
node tests/app.test.cjs
```

It covers all lessons, quiz generators, spaced repetition, custom quizzes, backup validation, spelling, result review/retry, and the progress page.

## Version 1.5.0 — find your starting point
Fretboard Lab is for guitarists who already know a few chords and want to understand theory. Learn offers an optional 16-question placement check, with two applied questions per existing unit, a recommended next lesson based on the result and later practice, and an optional open-chord refresher. The diagnostic is deliberately separate from scored practice, mastery and streaks; it samples knowledge and never locks lessons. Results save locally with progress, are included in backups, and survive offline use. The question bank includes new applied theory scenarios and daily practice prioritizes diagnosed gaps until there is practice history. No audio or account required.

## Version 2.0.0 — Vintage Acoustic (local-first release)
- Mobile-first daily dashboard: practice-day streak, seven-day activity, adjustable daily question target, next lesson, and expandable learning path. Existing practice history retains its meaning: one scored answer counts as a practice day; reaching the daily target is a separate achievement.
- New installations get skippable onboarding, optional name/experience/interests/genres, a goal choice and the existing diagnostic. Returning users retain their history and can run setup in Settings.
- Light preference weighting in generated practice, streak milestones, and an opt-in 30-practice-day challenge. Existing adaptive/spaced review still takes precedence.
- Settings include a preferred reminder time and an importable recurring calendar event. The calendar—not the web app—delivers these reminders, including on days already practiced.
- Google accounts, cross-device cloud synchronization and scheduled app push notifications require a separately configured backend (e.g. Firebase Authentication, security rules, conflict-safe private storage, and opt-in push subscriptions with a scheduled sender). They are not enabled or simulated in this release. Before enabling, verify security rules, user-isolated sync and migration, push permission/opt-out, delivery on installed iOS web apps, and costs. Do not put service-account keys or server secrets in the public repository.

### Version 2.2 — Journey and rewards

- All eight roadmap units are open. The recommended concept is a suggestion, never a prerequisite.
- XP is calculated from lifetime correct answers (5 each), first-completed lesson checks (25), first-passed checkpoints (50), completed daily quest sets (75), and unique completed guitar labs (20). It is separate from skill mastery.
- 34 deterministic achievements can be collected from three-tap guitar-case reveals; opening a trophy is optional and does not grant extra XP.
- Share cards are generated locally as PNGs. Web Share uses the device's share sheet when supported; copy/download alternatives remain available.
- Ten two-minute guitar labs are self-reported, with one knowledge check and no microphone access.
- The weekly report uses daily answer counts and newly collected accuracy evidence. Pre-update accuracy is not fabricated.
- Two optional one-day streak protections are earned at 3 and 7 practice days; neither records a practice answer.
- Rewards, labs and weekly evidence remain device-local and are included in backup exports. Accounts, cloud syncing, automatic push notifications and live friend leaderboards still require a future backend.

### Version 2.3 — Quest cases and weekly ranks

- Each daily quest earns its own collectible guitar case (10, 15 or 20 XP) and one monthly quest point. Milestones at 7, 13 and 20 points unlock additional 50, 75 and 125 XP cases. The previous all-three daily completion bonus remains.
- Tap an earned case three times to collect it. Claims are saved once, and unopened rewards carry forward across days and months.
- The personal weekly rank ladder runs Monday–Sunday. Copper, Silver, Gold, Emerald, Sapphire and Ebony use progressively higher weekly correct-answer targets (10 to 60). Promotion occurs at the next weekly rollover, with no demotion or lesson restrictions.
- Rank and quest records remain local and are included in validated backups. Online league opponents and leaderboards are not enabled.

### Version 2.3.1 — Personal guitar gift messages

The Guitar gift share option uses the last completed lesson or lesson quiz, saved across app restarts, in a personal text message without stats or an automatically attached link. Existing achievement and challenge sharing options are unchanged.

### Version 2.3.2 — Guitar Lab icon set

Ten unique illustrated marks distinguish the lab exercises, with matching detail-page icons and a completion check overlay. All artwork is embedded locally and works offline.

### Version 2.3.3 — Full-screen reward ceremony

All trophy, daily-quest and monthly-milestone cases now use a full-screen five-tap reveal. Each tap increases the visual intensity; only the fifth tap collects the deterministic reward. Closing early preserves the unopened case. Reduced-motion settings disable animations.

### Version 3.0.0 — Interface redesign
- Responsive Vintage Acoustic shell, accessible navigation icons, open learning path and clearer labels.
- Daily 5, saved questions, favorites, and the ten latest completed sessions are local-first and included in backups.
- Opt-in sound and vibration feedback (device support varies); level and streak milestone celebrations. No cloud sync or friend challenges.

### Version 3.1.0 — Five-position scale course
Choose any scale and key. Learn each of five linked regions, drill the four adjacent connections, then combine three, four and all five. Practice notes in both directions and shared notes along a selected string. Other scales add their extra notes to the matching pentatonic skeleton. Multiple-choice pentatonic practice now covers all positions and shared fret connections.

### Version 3.2.0 — Applied improvisation
- Learn chord-tone targeting, arpeggios, single-voice leading and playing the changes in an unlocked, interactive lesson.
- Explore four progressions in any of twelve keys and five fixed neck regions. Chord intervals and out-of-scale chord tones update as the harmony changes.
- Practice five-question multiple-choice sets; answers count toward existing skills, local progress, XP, review and session history.
- No audio detection, network connection, or account required.

### Version 3.3.0 — A clearer daily learning experience
- A single recommended lesson and five-question daily practice entry point, compact quests summary, expandable learning journey, and focused practice menu. Every lesson and advanced practice mode remains available.
- Three-step skippable onboarding; the original optional 16-question placement assessment and profile preferences remain.
- Full lessons start with explanations and diagrams; quick checks follow. Optional hints and a “Not sure yet” answer support mistakes and review rather than guessing. Daily practice includes an exact missed multiple-choice question when available.
- Chord workshop: transpose movable A-family shapes into minor, suspended, add9, seventh and power chords, compare interval formulas, and practice across keys.
- Three-note voice leading in Applied Improvisation: compare nearby complete triads on four string sets, with explicit string-by-string movements. Seventh chords are reduced to triads, not treated as full seventh-chord voicings.
- Existing local-first progress and backup schema are unchanged.
