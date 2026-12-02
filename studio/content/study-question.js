import { lessons } from './curriculum.js';

const lessonTracks = new Map(lessons.map((lesson) => [lesson.id, lesson.track]));

// An ID determines the option order so an answer saved on one device still grades on another.
export function makeQuestion(id, track, prompt, options, explanation, audio) {
  let seed = 2166136261;
  for (const letter of id) seed = Math.imul(seed ^ letter.charCodeAt(0), 16777619) >>> 0;
  const choices = [...options];
  for (let index = choices.length - 1; index > 0; index--) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    const pick = Math.floor((seed / 4294967296) * (index + 1));
    [choices[index], choices[pick]] = [choices[pick], choices[index]];
  }
  const question = { id, track, prompt, choices, answer: choices.indexOf(options[0]), explanation };
  if (audio) question.audio = audio;
  return question;
}

export function makeStudyQuestion({ lesson, family, variant, prompt, choices, explanation, audio }) {
  const track = lessonTracks.get(lesson);
  if (!track) throw new Error(`Unknown quiz lesson: ${lesson}`);
  const id = `study:${lesson}:${family}:${variant}`;
  const question = makeQuestion(id, track, prompt, choices, explanation, audio);
  return { ...question, lesson, family };
}
