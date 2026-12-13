// keynames.js
//
// Key name rules shared by the overlay and the Config UI. Loaded as a plain
// script by both pages (the Config UI includes it from ../overlay/), so the two
// always agree on which names are valid and what an alias means.
//
// The listener (src/listener.js) sends lowercase names derived from uiohook:
// letters ("w"), digits ("1"), named keys ("space", "enter", "f1",
// "numpad0", "semicolon"), arrows ("up"), and modifiers with their side
// ("lshift", "rshift", "lctrl", "rctrl", "lalt", "ralt", "lmeta", "rmeta").
//
// A layout may name a modifier without a side ("shift"); that cap lights for
// either physical key. Common spellings people type ("Left Shift",
// "ShiftLeft", "control", "esc") are mapped onto the canonical names here.
//
// This file holds static naming metadata only. It never sees input events.

(function (root) {
  'use strict';

  // Modifier keys that exist on both sides of the keyboard. Each generic name
  // maps to the two side-specific names the listener sends.
  const SIDES = {
    shift: ['lshift', 'rshift'],
    ctrl: ['lctrl', 'rctrl'],
    alt: ['lalt', 'ralt'],
    meta: ['lmeta', 'rmeta']
  };

  // Side-specific name back to its generic name.
  const GENERIC_OF = {};
  Object.keys(SIDES).forEach((generic) => {
    SIDES[generic].forEach((side) => {
      GENERIC_OF[side] = generic;
    });
  });

  // Alternate spellings, matched after lowercasing and removing spaces, dashes
  // and underscores. "Left Shift", "left-shift" and "ShiftLeft" all end up here
  // as "leftshift" or "shiftleft".
  const ALIASES = {
    leftshift: 'lshift', shiftleft: 'lshift', shiftl: 'lshift',
    rightshift: 'rshift', shiftright: 'rshift', shiftr: 'rshift',
    control: 'ctrl', leftctrl: 'lctrl', ctrlleft: 'lctrl', leftcontrol: 'lctrl', controlleft: 'lctrl', lcontrol: 'lctrl',
    rightctrl: 'rctrl', ctrlright: 'rctrl', rightcontrol: 'rctrl', controlright: 'rctrl', rcontrol: 'rctrl',
    leftalt: 'lalt', altleft: 'lalt',
    rightalt: 'ralt', altright: 'ralt', altgr: 'ralt',
    win: 'meta', windows: 'meta', super: 'meta', cmd: 'meta', command: 'meta', os: 'meta',
    leftmeta: 'lmeta', metaleft: 'lmeta', lwin: 'lmeta', leftwin: 'lmeta', winleft: 'lmeta',
    rightmeta: 'rmeta', metaright: 'rmeta', rwin: 'rmeta', rightwin: 'rmeta', winright: 'rmeta',
    esc: 'escape', return: 'enter', spacebar: 'space', caps: 'capslock',
    del: 'delete', ins: 'insert', pgup: 'pageup', pgdn: 'pagedown', pagedn: 'pagedown',
    arrowup: 'up', arrowdown: 'down', arrowleft: 'left', arrowright: 'right',
    tilde: 'backquote', grave: 'backquote', backtick: 'backquote'
  };

  // Every name the listener can send, plus the generic modifier names. Used by
  // the Config UI to flag a key name that will never light up.
  const KNOWN = new Set([
    'backspace', 'tab', 'enter', 'capslock', 'escape', 'space', 'pageup', 'pagedown',
    'end', 'home', 'left', 'up', 'right', 'down', 'insert', 'delete',
    'numpadmultiply', 'numpadadd', 'numpadsubtract', 'numpaddecimal', 'numpaddivide',
    'numpadenter', 'numpadend', 'numpadarrowdown', 'numpadpagedown', 'numpadarrowleft',
    'numpadarrowright', 'numpadhome', 'numpadarrowup', 'numpadpageup', 'numpadinsert',
    'numpaddelete', 'semicolon', 'equal', 'comma', 'minus', 'period', 'slash',
    'backquote', 'bracketleft', 'backslash', 'bracketright', 'quote',
    'numlock', 'scrolllock', 'printscreen'
  ]);
  for (let i = 0; i <= 9; i++) {
    KNOWN.add(String(i));
    KNOWN.add('numpad' + i);
  }
  for (let i = 1; i <= 24; i++) {
    KNOWN.add('f' + i);
  }
  for (let c = 97; c <= 122; c++) {
    KNOWN.add(String.fromCharCode(c));
  }
  Object.keys(SIDES).forEach((generic) => {
    KNOWN.add(generic);
    SIDES[generic].forEach((side) => KNOWN.add(side));
  });

  // Turn whatever the user typed for one key into its canonical name. Unknown
  // names come back lowercased and trimmed, unchanged otherwise.
  function normalize(name) {
    const lower = String(name || '').trim().toLowerCase();
    if (KNOWN.has(lower)) {
      return lower;
    }
    const squashed = lower.replace(/[\s_-]+/g, '');
    if (KNOWN.has(squashed)) {
      return squashed;
    }
    return ALIASES[squashed] || lower;
  }

  function isKnown(name) {
    return KNOWN.has(normalize(name));
  }

  // The generic modifier name for a side-specific one ("lshift" -> "shift"),
  // or null for any other key.
  function genericOf(name) {
    return GENERIC_OF[name] || null;
  }

  // The two side-specific names behind a generic modifier, or null.
  function sidesOf(name) {
    return SIDES[name] || null;
  }

  root.KeyCastKeyNames = { normalize, isKnown, genericOf, sidesOf };
})(typeof window !== 'undefined' ? window : globalThis);
