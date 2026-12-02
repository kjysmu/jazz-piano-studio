import { icon, esc, link } from './ui.js';
import { sources } from './content/curriculum.js';

const projects = [
  {
    title: 'Comp behind a melody',
    source: 'blue-note',
    listen:
      'Listen to the opening theme of “Autumn Leaves” on Somethin’ Else. Hum the horn part through the silences and mark two places where the piano answers.',
    play: 'Record the vocal accompaniment study twice. In the second take, leave the singer’s entrances clear and answer just one breath at the piano.',
    lesson: 'make-room-for-a-vocal',
  },
  {
    title: 'Keep two parts independent',
    source: 'wp-head-hunters',
    listen:
      'On “Chameleon” from Head Hunters, sing the repeating bass figure. Keep singing it as you listen for a different attack from the keys above it.',
    play: 'Loop the first bar of the funk study. Play the lower staff four times, then add the upper part without changing the length of your bass notes.',
    lesson: 'funk-sixteenth-pockets',
  },
  {
    title: 'Take a voicing off the page',
    source: 'boling-online',
    listen:
      'Choose a drop-voicing demonstration from Mark Boling’s piano lessons. Pause after a chord, sing its top and bottom pitches, then find those two notes at your piano.',
    play: 'Read the original drop-two score. Play just the outer voices, add the inside notes, then repeat the four-part shape in another key.',
    lesson: 'drop-two',
  },
  {
    title: 'Follow a chorus by ear',
    source: 'basie-guide',
    listen:
      'Follow the chorus map for the 1937 “One O’Clock Jump” in the listening guide. Count twelve bars aloud through a change of soloist.',
    play: 'Transfer that sense of form to “Low Water.” Play its head, improvise one chorus, and recover the head on bar one without restarting.',
    lesson: 'minor-blues-low-water',
  },
];

export function assignedListening() {
  const entries = projects.map((project) => {
    const source = sources.find((s) => s.id === project.source);
    if (!source) return '';
    return `<details class="milestone"><summary><strong>${esc(project.title)}</strong><small>${icon('headphones', 16)}</small></summary><p>${esc(project.listen)}</p><p>${esc(project.play)}</p><div class="listening-links"><a class="text-link" href="${esc(source.url)}" target="_blank" rel="noopener noreferrer">${esc(source.title)} ${icon('external', 13)}</a>${link('lesson/' + project.lesson, 'Open the piano score', 'text-link', 'book')}</div></details>`;
  });
  return `<section class="listening-projects"><div class="section-head"><h2>From the recording to the piano</h2></div><div class="panel">${entries.join('')}</div></section>`;
}
