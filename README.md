# Offbeat Jazz Piano Studio

[Open the studio on GitHub Pages](https://kjysmu.github.io/jazz-piano-studio/)

Offbeat is an English-language jazz piano practice app with 150 original lessons across six paths. Each lesson has a playable score, piano drills, a mastery check, and specific readings. The 72 workshops include 401 measures of original music. Search by topic, style, or technique in the [lesson catalog](https://kjysmu.github.io/jazz-piano-studio/#/catalog).

The quiz room has 4,998 explained questions. Its 3,558 score-based questions include 2,872 reading prompts and 686 listening prompts. Across the whole bank there are 1,039 listening exercises and 715 questions with engraved scores for all four answer choices.

Start with the [grand-staff lesson](https://kjysmu.github.io/jazz-piano-studio/#/lesson/grand-staff-landmarks) to learn the clefs and middle C, or take the [12-question check-in](https://kjysmu.github.io/jazz-piano-studio/#/quiz/check-in) for a recommendation. Play a score at full speed, 75%, or 50%, or repeat an individual measure. Click a note to play from it. When using a keyboard, focus a note, move with the arrow keys, and press Enter to play. Four complete workshop charts also let you select and loop whole phrases or form sections. Seven performance milestones include accompanying another musician and preparing a three-tune set.

Each lesson has 24–51 focused questions. Choose [score reading](https://kjysmu.github.io/jazz-piano-studio/#/quiz/notation), build a set by path and format, or revisit missed questions. Dedicated listening tests reveal the source score after grading. Practice sets prioritize questions you have yet to answer. The progress page shows how much of each path’s bank you have tried.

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

The reference library connects 11 supplied books and 33 online resources to the lessons that use them. Four guided listening projects pair recordings or piano demonstrations with original scores. Each lesson identifies relevant chapters or sections. The source PDFs stay in the local book folder, which Git ignores.

Piano samples are from Alexander Holm’s [Salamander Grand Piano](https://github.com/Tonejs/audio/tree/master/salamander), licensed under [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/). Offbeat changes playback pitch and note envelopes. Font licenses are included with the bundled fonts.

Score engraving uses [abcjs](https://www.abcjs.net/) 6.7.3, distributed locally with its MIT license. The scores use the original authored pitch spellings. For older listening clips with expressive timing, a note below the score identifies when durations have been rounded for reading.
