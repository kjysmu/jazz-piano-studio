# Offbeat Jazz Piano Studio

[Open the studio on GitHub Pages](https://kjysmu.github.io/jazz-piano-studio/)

Offbeat is an English-language jazz piano practice app with 200 lessons across six paths. Each lesson has a playable score, piano drills, a mastery check, and specific readings. The 72 workshops include 401 measures of original music. Another 36 session studies add 209 measures, 108 piano drills, and two complete heads written for the bandstand. The set repertoire adds another 12 original heads and two arrangements of early standards. Search by topic, style, or technique in the [lesson catalog](https://kjysmu.github.io/jazz-piano-studio/#/catalog).

The quiz room has 6,226 explained questions. Its 4,786 score-based questions include 3,870 reading prompts and 916 listening prompts. Across the whole bank there are 1,269 listening exercises and 952 questions with engraved scores for all four answer choices.

Start with the [grand-staff lesson](https://kjysmu.github.io/jazz-piano-studio/#/lesson/grand-staff-landmarks) to learn the clefs and middle C, or take the [12-question check-in](https://kjysmu.github.io/jazz-piano-studio/#/quiz/check-in) for a recommendation. Play a score at full speed, 75%, or 50%, or repeat an individual measure. Click a note to play from it. When using a keyboard, focus a note, move with the arrow keys, and press Enter to play. Twenty complete Bandstand charts also let you select and loop whole phrases or form sections. Seven performance milestones include accompanying another musician and preparing a three-tune set.

Each lesson has 24–51 focused questions. Choose [score reading](https://kjysmu.github.io/jazz-piano-studio/#/quiz/notation), build a set by path and format, or revisit missed questions. Dedicated listening tests reveal the source score after grading. Practice sets prioritize questions you have yet to answer. The progress page shows how much of each path’s bank you have tried.

On [the bandstand](https://kjysmu.github.io/jazz-piano-studio/#/bandstand), choose one of 20 charts, a form section, a tempo and up to eight choruses. A one-bar count-in starts the bass and drums. The optional piano guide plays the written part on every pass or only on the first and last choruses. Each chart opens an eight-question tune quiz with two listening questions. Record the studio piano, a MIDI controller, or an acoustic piano through your microphone. Listen back, save a listening note, or download the audio. Recordings and listening notes stay on the device. Signed-in practice history includes recorded time and saved lessons across devices.

The [club set](https://kjysmu.github.io/jazz-piano-studio/#/sets/club) runs 43:14 for ten tunes at the programmed tempos. First call and The late set offer shorter programs. In [My set](https://kjysmu.github.io/jazz-piano-studio/#/sets/custom), add and reorder tunes, then set their tempos and choruses. Continuous backing counts in the next tune automatically. Completed tunes appear in practice history. Recording captures one tune at a time. Your custom order and rehearsal position are saved on the device.

The early standards use original piano accompaniments for the refrains of *Avalon* (1920) and *Bill Bailey, Won’t You Please Come Home?* (1902). The opening pickup of *Avalon* falls inside the count-in, followed by the 32-bar form. Both lessons link to the Johns Hopkins first-edition scores.

Use **Save lesson** to keep a personal practice list. Open the lesson finder with **Ctrl K** or **⌘ K** and use the arrow keys and Enter to choose a score.

The practice room includes a two-octave sampled piano, a metronome, and four progressions with transposable two-hand scores. Record minutes at the piano to build a practice calendar alongside lesson completions and quiz accuracy.

[Play your answer](https://kjysmu.github.io/jazz-piano-studio/#/play) offers 16 melody and voicing tasks in 12 keys. Answer with touch, computer keys, or a connected MIDI keyboard in a browser with Web MIDI support. Compare your written answer with the playable model. Melodies are checked for pitch and direction, and chords accept any inversion. Progress records successful keys for each skill.

## Run locally

Serve the static app from the repository root.

```sh
python3 -m http.server 4178 --directory studio
```

Open <http://localhost:4178/>. The static server runs the app directly with native browser modules and Web Audio. Pushing changes to the main branch runs the GitHub Pages workflow and publishes the contents of the studio directory.

Run the quiz, score, and saved-progress checks with Node.js 24 or later. The score checks parse the engraving and compare its pitch, onset, and duration with the piano's event data.

```sh
node --test tests/*.test.mjs
```

## Accounts and progress

Guest activity stays in the current browser. The sign-up and sign-in buttons use Puter's hosted account flow. Connecting an account adds this browser's guest activity to its private, app-scoped key-value store. Each study activity has its own key so two devices can contribute independent sessions. Pending writes are kept on the device and retried when the connection returns. Puter requires internet access for sign-in and synchronization.

## Learning materials

The reference library connects 11 supplied books and 43 online resources to the lessons that use them. Four guided listening projects pair recordings or piano demonstrations with original scores. Each lesson identifies relevant chapters or sections. The source PDFs stay in the local book folder, which Git ignores.

Piano samples are from Alexander Holm’s [Salamander Grand Piano](https://github.com/Tonejs/audio/tree/master/salamander), licensed under [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/). Offbeat changes playback pitch and note envelopes. The WebM recorder uses [fix-webm-duration 1.0.6](https://github.com/yusitnikov/fix-webm-duration) to store a seekable duration in each take. Its MIT license is included with the library. Font licenses are included with the bundled fonts.

Score engraving uses [abcjs](https://www.abcjs.net/) 6.7.3, distributed locally with its MIT license. The scores use the original authored pitch spellings. For older listening clips with expressive timing, a note below the score identifies when durations have been rounded for reading.
