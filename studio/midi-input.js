import { pressKey, releaseKey } from './practice.js';

let access,
  pending = false,
  generation = 0,
  message = '';
const inputs = new Map();

function refresh() {
  const label = document.getElementById('midi-status'),
    button = document.querySelector('[data-action="keys-midi"]');
  if (label) label.textContent = message;
  if (button) {
    button.disabled = pending;
    button.textContent = access ? 'Disconnect MIDI' : 'Connect MIDI keyboard';
  }
}
export function midiControls() {
  if (!navigator.requestMIDIAccess) return '';
  return '<div class="midi-input"><button type="button" class="text-link" data-action="keys-midi">Connect MIDI keyboard</button><small id="midi-status" role="status"></small></div>';
}
export { refresh as refreshMidi };

function removeInput(input) {
  const entry = inputs.get(input);
  if (!entry) return;
  input.removeEventListener('midimessage', entry.handler);
  for (const key of entry.down) releaseKey(key);
  inputs.delete(input);
  if (input.connection === 'open') void input.close().catch(() => {});
}
function portsChanged() {
  if (!access) return;
  const available = [...access.inputs.values()].filter((input) => input.state === 'connected');
  for (const input of inputs.keys()) if (!available.includes(input)) removeInput(input);
  for (const input of available) {
    if (inputs.has(input)) continue;
    const down = new Set(),
      pedals = new Set(),
      deferred = new Map();
    function release(key) {
      releaseKey(key);
      down.delete(key);
      deferred.delete(key);
    }
    const handler = ({ data, timeStamp }) => {
      const [status, note, velocity] = data;
      const command = status & 0xf0,
        channel = status & 15;
      if (command === 0xb0) {
        if (note === 64) {
          if (velocity >= 64) pedals.add(channel);
          else {
            pedals.delete(channel);
            for (const [key, ch] of deferred) if (ch === channel) release(key);
          }
        } else if (note === 120 || note === 123) {
          pedals.delete(channel);
          for (const key of down)
            if (key.startsWith('midi-' + input.id + '-' + channel + '-')) release(key);
        }
        return;
      }
      if (!Number.isInteger(note) || note < 21 || note > 108) return;
      const key = 'midi-' + input.id + '-' + channel + '-' + note;
      if (command === 0x90 && velocity > 0) {
        if (
          !document.querySelector('#piano-answer, #band-piano, #coach-keys') ||
          document.querySelector('dialog[open]')
        )
          return;
        if (down.has(key)) release(key);
        down.add(key);
        pressKey(key, note, 0.17 + (0.83 * velocity) / 127, timeStamp);
      } else if (command === 0x80 || (command === 0x90 && velocity === 0)) {
        if (pedals.has(channel) && down.has(key)) deferred.set(key, channel);
        else release(key);
      }
    };
    input.addEventListener('midimessage', handler);
    inputs.set(input, { handler, down });
  }
  message = available.length
    ? 'Listening to ' + available.map((input) => input.name || 'MIDI input').join(', ') + '.'
    : 'Connect a MIDI keyboard to this device.';
  refresh();
}
export function leaveMidi() {
  generation++;
  access?.removeEventListener('statechange', portsChanged);
  for (const input of inputs.keys()) removeInput(input);
  access = undefined;
  pending = false;
  message = '';
  refresh();
}
export async function toggleMidi() {
  if (access) {
    leaveMidi();
    return;
  }
  if (pending || !navigator.requestMIDIAccess) return;
  const ticket = ++generation;
  pending = true;
  message = 'Waiting for MIDI access…';
  refresh();
  try {
    const granted = await navigator.requestMIDIAccess({ sysex: false });
    if (ticket !== generation) return;
    access = granted;
    access.addEventListener('statechange', portsChanged);
    portsChanged();
  } catch {
    if (ticket === generation)
      message = 'MIDI access is unavailable. You can play the on-screen piano or use the computer keys.';
  } finally {
    if (ticket === generation) {
      pending = false;
      refresh();
    }
  }
}
