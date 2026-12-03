// One complete pass through each song. The published verse, repeated lyrics
// and first endings are omitted. Performance details live with each chart.
export function moreForms(source, opening) {
  const after = opening('after-youve-gone'),
    watch = opening('someone-to-watch'),
    had = opening('it-had-to-be-you'),
    blues = opening('st-louis-blues');
  const reply = '~B4:1.5 G4:0.5 A4:0.5 G#4:0.5 A4:0.5 B4:0.5';
  const turn = '~G4:2.5 C5:0.5 C5:0.5 C5:0.5';
  return [
    {
      ...source('after-youve-gone'),
      bpm: 108,
      feel: 'swing',
      level: 'advanced',
      print:
        'Printed page 3. Play the 20 written chorus bars in 4/4, taking the second ending. A band counting twice as fast may call this a 40-bar form.',
      summary:
        'Follow an unusual 20-bar form. Hear the same borrowed minor chord twice, then leave room for the extra four-bar closing phrase.',
      sections: [
        [
          'First statement',
          after,
          'Fmaj7 Fm6 Cmaj7 A7 D9 G9 C6 C7',
          'ocsgcgos',
          'Move A down to A♭ inside the first two chords. Hold the F bass steady. C7 in the eighth bar prepares another F.',
        ],
        [
          'Return',
          after.slice(0, 4),
          'Fmaj7 Fm6 Cmaj7 A7',
          'gcag',
          'Let the bassist carry the roots. Keep the second statement lighter so the next high note has room to grow.',
        ],
        [
          'High answer',
          [
            'F5 E5',
            'D5:0.5 G#4:0.5 A4:0.5 E5:1.5 D5:1',
            '-:0.5 D#5:0.5 E5:0.5 C5:0.5 D5:0.5 C#5:0.5 D5:0.5 B4:0.5',
            'C5:0.5 D#4:0.5 E4:0.5 B4:1.5 A4:1',
          ],
          'Dm7 E7 Am7,D7 C6,A7',
          'osgc',
          'Start the long descent with a singing high F. Slow the next two bars down and separate the chromatic approaches from the notes they target.',
        ],
        [
          'Four-bar close',
          [
            'G4:0.5 A4:0.5 C5:0.5 E5:2.5',
            '-:0.5 F4:0.5 G4:0.5 B4:0.5 D5:1 E5:1',
            'E5:0.5 C5:2.5 E5:1',
            'C5:3 -:1',
          ],
          'D9 G9 C6,G7 C6',
          'ogso',
          'Count a full four bars after the chromatic answer. Let the last C settle, then lift both hands for the written rest.',
        ],
      ],
    },
    {
      ...source('someone-to-watch'),
      bpm: 72,
      feel: 'ballad',
      level: 'intermediate',
      print:
        'Printed pages 5–7, the complete refrain with the second ending. Keep the dotted pickup figures inside the bar.',
      summary:
        'Shape a ballad in four eight-bar phrases. Leave space beneath the rising pickup and bring the bridge out with a change of register.',
      sections: [
        [
          'A · Opening',
          watch,
          'Eb6 Dm7,G7 Cm7,F7 Fm7,Bb7 Fm7 Bb7 Eb6 Ebmaj7',
          'sgggscso',
          'Let the pickup breathe after beat one. Follow the descending high notes through the half-bar changes.',
        ],
        [
          'A · Lead into the bridge',
          [...watch.slice(0, 6), 'Eb4', '~Eb4 F4 G4 Bb4'],
          'Ebmaj7 Dm7,G7 Cm7,F7 Fm7,Bb7 Fm9 Bb9 Eb6 Eb7',
          'acgcsgoa',
          'Start the repeat with a delayed chord. Hear D♭ in the last dominant as an invitation to move to A♭.',
        ],
        [
          'B · Across the bar',
          [
            'D5 Eb5 D5 Eb5',
            'F5:1 Eb5:2 D5:1',
            'F5:1 Eb5:2 D5:1',
            'F5:1 Eb5:2 C5:1',
            'Eb5:1 D5:2 C5:1',
            'Eb5:1 D5:2 B4:1',
            'G4',
            '~G4 F4',
          ],
          'Ab6 Abm6 Eb6/G C7 Fm7 F7 Bb7 Bb7',
          'ogcsogsa',
          'Sing the descending end notes D, C and B. Keep the half notes floating across beats two and three. Try the bridge with brushes alone.',
        ],
        [
          'A · Last statement',
          [...watch.slice(0, 7), '~G4:1 -:3'],
          'Eb6 Dm7,G7 Cm7,F7 Fm7,Bb7 Fm9 Bb7 Ebmaj7 Eb6',
          'ogccsgoh',
          'Thin the final cadence to a held melody over one low shape. Try a major seventh ending and compare it with the written sixth.',
        ],
      ],
    },
    {
      ...source('it-had-to-be-you'),
      bpm: 94,
      feel: 'ballad',
      level: 'intermediate',
      pickup: had[0],
      print:
        'Printed pages 3–5. Play the opening pickup with the count-in. Use the second ending and sustain its G through the final downbeat.',
      summary:
        'Accompany a long vocal line through a series of dominant chords. Let the right hand anticipate each arrival and delay a few left-hand answers.',
      sections: [
        [
          'Opening dominants',
          [...had.slice(1), '~B4:1 A4:1 B4:0.5 A4:0.5 B4:0.5 C5:0.5'],
          'Gmaj7 G6 E7 E7 A9 A7 A9 A7',
          'ogcagcsa',
          'The melody anticipates the tonic major seventh during the pickup. Let the left hand enter on the downbeat without repeating that note.',
        ],
        [
          'First cadence',
          [
            '~C5',
            '~C5:1 B4:1 A4:0.5 B4:0.5 A4:0.5 G4:0.5',
            '~G4',
            '~G4:1 G4:1 G4:0.5 F#4:0.5 G4:0.5 A4:0.5',
            '~A4:2 G4:0.5 F#4:0.5 G4:0.5 A4:0.5',
            '~A4:2 B4:0.5 D5:0.5 B4:0.5 A4:0.5',
            '~A4',
            '~A4:1 D4:1 E4:0.5 D4:0.5 E4:0.5 F#4:0.5',
          ],
          'Am7 D7 G6 E7 A9 A7 Am7 D7',
          'sgoacgsa',
          'Hear C as the minor third of A minor, then the seventh of D7. Keep the right hand down while that role changes.',
        ],
        [
          'Return',
          [
            had[1],
            had[2],
            had[3],
            had[4],
            reply,
            reply,
            '~B4',
            '~B4:1 B4:1 B4:0.5 C5:0.5 D5:0.5 E5:0.5',
          ],
          'Gmaj7 G6 E7 E7 A9 A7 A9 D7',
          'agocgcso',
          'Compare the rests under this return with the opening. Build gradually toward the high E that anticipates the fourth chord.',
        ],
        [
          'Final eight',
          [
            '~E5:2 E4:0.5 F#4:0.5 G4:0.5 A4:0.5',
            '~A4:2 A4:0.5 B4:0.5 C5:0.5 D5:0.5',
            '~D5:2 A4:0.5 B4:0.5 A4:0.5 G4:0.5',
            '~G4:1 F#4:1 E4:0.5 D4:0.5 E4:0.5 G4:0.5',
            '~G4:2 F#4:0.5 E4:0.5 F#4:0.5 A4:0.5',
            '~A4:2 B4:0.5 D5:0.5 B4:0.5 G4:0.5',
            '~G4',
            '~G4:1 -:3',
          ],
          'Cmaj7 Cm6 G6/B E7 Am7 D7 Gmaj7 G6',
          'ocsggcoh',
          'Carry E into C major. Hear how E♭ in C minor changes the mood before G returns. Keep the last held G clear through the final release.',
        ],
      ],
    },
    {
      ...source('st-louis-blues'),
      bpm: 98,
      feel: 'shuffle',
      level: 'advanced',
      print:
        'Printed pages 2–5. This 40-bar performance takes one opening blues, the minor strain and the closing blues with its second ending. It omits the instrumental introduction, alternate verses, grace notes and return to the beginning. The 2/4 values are doubled and the transitions adapted for one steady pulse.',
      summary:
        'Keep your place across a twelve-bar blues, a sixteen-bar minor strain and the final twelve. Hear the contrast between a shuffle and the more spacious minor harmony.',
      sections: [
        [
          'Opening blues',
          [
            ...blues,
            'F#4:0.5 A4:0.5 F#4:0.5 D4:0.5 D4:2',
            '-:0.5 Bb4:0.5 Bb4:0.5 Bb4:0.5 A4:2',
            'G4',
            turn,
          ],
          'G7 C7 G7 G7 C7 C7 G7 G7 D7 C7 G7 D7',
          'sgtopgsoogsa',
          'Count the quick move to C7 in bar two. Keep the last three pickup notes light as the band prepares the minor strain.',
        ],
        [
          'Minor strain · Call',
          [
            'D5:0.5 D5:3.5',
            '-:0.5 C5:0.5 C5:0.5 C#5:0.5 D5:0.5 Bb4:1.5',
            'A4',
            '~A4:2.5 C5:0.5 C5:0.5 C5:0.5',
            'C5:0.5 C5:3.5',
            '-:0.5 C5:0.5 C#5:0.5 D5:0.5 A4:2',
            'G4',
            '~G4:2 -:1 D5:0.5 D5:0.5',
          ],
          'Gm6 Gm6 D7 D7 D7 D7 Gm6 Gm6',
          'ogsaogsa',
          'Give the minor third B♭ room to sound. Try bossa for this section to practice the Latin contrast with a different bass pulse.',
        ],
        [
          'Minor strain · Answer',
          [
            'D5:0.5 D5:3.5',
            '-:0.5 C5:1 C#5:0.5 D5:0.5 Bb4:1.5',
            'A4',
            '~A4:2 -:1 C5:0.5 C5:0.5',
            'C5:0.5 C5:0.5 C5:3',
            '-:0.5 C5:0.5 C#5:0.5 D5:0.5 G4:2',
            'E4:1 F#4:1 B4:2',
            '~B4:3 G#4:0.5 A4:0.5',
          ],
          'Gm6 Gm6 D7 D7 D7 D7 G6 G7',
          'cgsagcos',
          'Move B♭ up to B natural at the return to major. Signal the last blues with the short rising pickup.',
        ],
        [
          'Closing blues',
          [
            'G4:1 G#4:0.5 A4:0.5 G4:1 G#4:0.5 A4:0.5',
            'G4:1 G#4:0.5 A4:0.5 G4:0.5 A4:0.5 B4:0.5 G4:0.5',
            '~G4',
            '~G4:2 -:1 G#4:0.5 A4:0.5',
            'G4:0.5 F#4:0.5 D4:0.5 F#4:0.5 G4:0.5 Bb4:1.5',
            'G4:1 F#4:0.5 D4:0.5 F#4:0.5 G#4:0.5 A4:0.5 G4:0.5',
            '~G4',
            '~G4:2 -:1 G#4:0.5 A4:0.5',
            'C5:1 G#4:0.5 A4:0.5 D4:0.5 G4:0.5 A4:0.5 C4:0.5',
            '~C4:0.5 G#4:0.5 A4:0.5 D4:1 G4:0.5 A4:0.5 F#4:0.5',
            'G4',
            '~G4:2 -:2',
          ],
          'G7 G7 G7 G7 C7 C7 G7 G7 D7 D7 G6 G6',
          'ogsaogsaogoh',
          'Keep the chromatic approaches connected. Let the last G settle for six beats before the band releases.',
        ],
      ],
    },
  ];
}
