import { lessons } from './curriculum.js';
import { excerpt } from './arrangement-questions.js';
import { hit } from './score-study.js';
import { makeStudyQuestion } from './study-question.js';
import { passage, scoreStaff } from '../score-model.js';

function takes(lesson, check, firstBar, lastBar) {
  const versions = lesson.versions || lesson.editions;
  if (versions) {
    return [check.from, check.to].map((index) => excerpt(versions[index].score, firstBar, lastBar));
  }
  const { key, meter, bpm } = lesson.example;
  const original = {
    key,
    meter,
    bpm,
    staff: scoreStaff(lesson.example),
    startBar: firstBar,
    events: passage(lesson.example, firstBar - 1, 0, lastBar - firstBar + 1).events,
  };
  const changes = new Map(check.changes.map((change) => [change.at, change]));
  const alternate = {
    ...original,
    events: original.events.flatMap((event, i) => {
      const change = changes.get(i);
      if (!change) return [event];
      if (change.replaceWith) return change.replaceWith.map(([beats, hands]) => hit('', beats, hands));
      const beats = change.beats ?? event.beats;
      return [change.hands === undefined ? { ...event, beats } : hit('', beats, change.hands)];
    }),
  };
  return [original, alternate];
}
function comparisonQuestion(lesson, check) {
  const { firstBar, lastBar = firstBar } = check;
  const [original, alternate] = takes(lesson, check, firstBar, lastBar);
  const range = firstBar === lastBar ? 'Bar ' + firstBar : 'Bars ' + firstBar + '–' + lastBar;
  const caption =
    range + ' · ' + (lesson.versions || lesson.editions ? lesson.title : lesson.example.title);
  const q = makeStudyQuestion({
    lesson: lesson.id,
    family: 'score-compare-takes',
    variant: check.id,
    prompt: check.prompt + ' (' + caption + ')',
    choices: check.choices,
    explanation: check.explanation,
    audio: original,
  });
  return {
    ...q,
    questionText: check.prompt,
    scoreCaption: caption,
    scoreMode: 'listen',
    score: original,
    alternateScore: alternate,
  };
}

export const comparisonQuestions = lessons.flatMap((lesson) =>
  (lesson.comparisons || []).map((check) => comparisonQuestion(lesson, check)),
);
