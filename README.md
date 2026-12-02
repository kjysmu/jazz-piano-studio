# Offbeat Jazz Piano Studio

[Open the studio on GitHub Pages](https://kjysmu.github.io/jazz-piano-studio/)

Offbeat is an English-language jazz piano practice app. Six paths contain 42 original lessons with playable examples, keyboard drills, mastery checks, and specific readings. The quiz room has 1,440 explained questions, including 353 playable listening exercises.

Start with the [12-question practice check-in](https://kjysmu.github.io/jazz-piano-studio/#/quiz/check-in) to get a recommended lesson or piano exercise. Each lesson has 18–28 focused questions. Build a set by path, lesson, format, and length, try the daily five, or revisit missed questions. Practice sets prioritize questions you have yet to answer. The progress page shows how much of each path’s question bank you have tried.

The practice room includes a two-octave sampled piano, a metronome, and four transposable progressions. Record minutes at the piano to build a practice calendar alongside lesson completions and quiz accuracy.

## Run locally

Serve the static app from the repository root.

```sh
python3 -m http.server 4178 --directory studio
```

Open <http://localhost:4178/>. The static server runs the app directly with native browser modules and Web Audio. Pushing changes to the main branch runs the GitHub Pages workflow and publishes the contents of the studio directory.

Run the quiz and saved-progress checks with Node.js 24 or later.

```sh
node --test tests/quiz.test.mjs
```

## Accounts and progress

Guest activity stays in the current browser. The sign-up and sign-in buttons use Puter's hosted account flow. Connecting an account adds this browser's guest activity to its private, app-scoped key-value store. Each study activity has its own key so two devices can contribute independent sessions. Pending writes are kept on the device and retried when the connection returns. Puter requires internet access for sign-in and synchronization.

## Learning materials

The reference library lists the 11 books supplied for the project and links to the public educational resources. Each lesson identifies relevant chapters or sections. The source PDFs stay in the local book folder, which Git ignores.

Piano samples are from Alexander Holm’s [Salamander Grand Piano](https://github.com/Tonejs/audio/tree/master/salamander), licensed under [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/). Offbeat changes playback pitch and note envelopes. Font licenses are included with the bundled fonts.
