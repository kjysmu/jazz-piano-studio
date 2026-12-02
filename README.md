# Offbeat Jazz Piano Studio

[Open the studio on GitHub Pages](https://kjysmu.github.io/jazz-piano-studio/)

Offbeat is an English-language jazz piano practice app. Six paths contain 78 original lessons with playable staff notation, keyboard drills, mastery checks, and specific readings. The quiz room has 3,270 explained questions. The 1,830 score-based questions include 1,460 reading prompts and 370 listening prompts. Across the whole bank there are 723 listening exercises and 364 questions with staff notation for all four answer choices.

Start with the [grand-staff lesson](https://kjysmu.github.io/jazz-piano-studio/#/lesson/grand-staff-landmarks) to learn the clefs and middle C, or take the [12-question check-in](https://kjysmu.github.io/jazz-piano-studio/#/quiz/check-in) for a recommendation. Play a score at full speed, 75%, or 50%, or repeat an individual measure. Click a note to play from it. When using a keyboard, focus a note, move with the arrow keys, and press Enter to play. The learning paths include five performance milestones and an original recital piece.

Each lesson has 24–51 focused questions. Choose [score reading](https://kjysmu.github.io/jazz-piano-studio/#/quiz/notation), build a set by path and format, or revisit missed questions. Dedicated listening tests reveal the source score after grading. Practice sets prioritize questions you have yet to answer. The progress page shows how much of each path’s bank you have tried.

The practice room includes a two-octave sampled piano, a metronome, and four progressions with transposable two-hand scores. Record minutes at the piano to build a practice calendar alongside lesson completions and quiz accuracy.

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

The reference library lists the 11 books supplied for the project and links to the public educational resources. Each lesson identifies relevant chapters or sections. The source PDFs stay in the local book folder, which Git ignores.

Piano samples are from Alexander Holm’s [Salamander Grand Piano](https://github.com/Tonejs/audio/tree/master/salamander), licensed under [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/). Offbeat changes playback pitch and note envelopes. Font licenses are included with the bundled fonts.

Score engraving uses [abcjs](https://www.abcjs.net/) 6.7.3, distributed locally with its MIT license. The scores use the original authored pitch spellings. For older listening clips with expressive timing, a note below the score identifies when durations have been rounded for reading.
