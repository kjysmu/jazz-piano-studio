import { avalon, blue } from './arrange-foundations.js';
import { rhythm, georgia } from './arrange-swing.js';
import { watch, tea } from './arrange-ballads.js';
import { after, had } from './arrange-harmony.js';
import { bill, louis } from './arrange-time.js';

export const arrangements = [avalon, bill, louis, watch, blue, after, had, georgia, tea, rhythm];

const scans = {
  'print-louis': 'W._C._Handy_-_St._Louis_Blues_(1914,_Pace_and_Handy).pdf',
  'print-watch': 'Someone_to_watch_over_me_(1926)_sheet_music.pdf',
  'print-blue': 'Blue_Skies_(1927)_sheet_music.pdf',
  'print-had': 'It_Had_to_Be_You_(1924)_sheet_music.pdf',
  'print-georgia': 'Sweet_Georgia_Brown_(1925)_sheet_music.pdf',
  'print-tea': 'Tea_for_Two_-_Sheet_music.pdf',
  'print-rhythm': 'George_Gershwin_and_Ira_Gershwin_-_I_Got_Rhythm.pdf',
};
export const arrangementSources = [after, louis, watch, blue, had, georgia, tea, rhythm].map(
  (lesson) => {
    const id = Object.keys(lesson.reading)[0];
    return {
      id,
      type: 'web',
      title: lesson.title + ' · published sheet music',
      author: lesson.credit,
      detail: lesson.reading[id],
      url:
        id === 'print-after'
          ? 'https://levysheetmusic.mse.jhu.edu/collection/151/004'
          : 'https://commons.wikimedia.org/wiki/File:' + scans[id],
    };
  },
);
