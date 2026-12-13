// ABYSSAL HOOK — input.js
// One job: keyboard + mouse, turned into game intents.
// Keys: Enter/click = cast / strike / advance; Space or mouse hold =
// reel; 1/2/3 = pick a zone (1-8 buy in the shop); G = guide;
// B = bracket; C = craft; S = shop; T = title; Esc = back to title.
// No other keys do anything.

export function bindInput(canvas, hooks) {
  // hooks: { onCast, onStrike, onReelStart, onReelEnd, onKey(action) }
  let reeling = false;

  function startReel() {
    if (!reeling) {
      reeling = true;
      hooks.onReelStart();
    }
  }

  function endReel() {
    if (reeling) {
      reeling = false;
      hooks.onReelEnd();
    }
  }

  canvas.addEventListener('mousedown', (e) => {
    if (e.button !== 0) return;
    startReel();
    hooks.onCast();
  });
  window.addEventListener('mouseup', endReel);
  canvas.addEventListener('mouseleave', endReel);

  window.addEventListener('keydown', (e) => {
    if (e.repeat) return;
    switch (e.code) {
      case 'Space':
        e.preventDefault();
        startReel();
        hooks.onStrike();
        break;
      case 'Enter':
        hooks.onCast();
        break;
      case 'Digit1': hooks.onKey('zone-1'); hooks.onKey('buy-1'); break;
      case 'Digit2': hooks.onKey('zone-2'); hooks.onKey('buy-2'); break;
      case 'Digit3': hooks.onKey('zone-3'); hooks.onKey('buy-3'); break;
      case 'Digit4': hooks.onKey('buy-4'); break;
      case 'Digit5': hooks.onKey('buy-5'); break;
      case 'Digit6': hooks.onKey('buy-6'); break;
      case 'Digit7': hooks.onKey('buy-7'); break;
      case 'Digit8': hooks.onKey('buy-8'); break;
      case 'KeyG': hooks.onKey('guide'); break;
      case 'KeyB': hooks.onKey('bracket'); break;
      case 'KeyC': hooks.onKey('craft'); break;
      case 'KeyS': hooks.onKey('shop'); break;
      case 'KeyT': hooks.onKey('title'); break;
      case 'Escape': hooks.onKey('title'); break;
      default: break;
    }
  });
  window.addEventListener('keyup', (e) => {
    if (e.code === 'Space') endReel();
  });

  return {
    isReeling: () => reeling,
  };
}

// Is this pointer position inside a rectangle? Used by main.js for
// click targets on the dive screen (zone cards).
export function inside(x, y, rect) {
  return x >= rect.x && x <= rect.x + rect.w && y >= rect.y && y <= rect.y + rect.h;
}

// Zone card rectangles on the 1280x720 stage (match drawDive).
export const ZONE_CARDS = [
  { zone: 'sunlit', x: 60, y: 160, w: 380, h: 380 },
  { zone: 'twilight', x: 470, y: 160, w: 380, h: 380 },
  { zone: 'midnight', x: 880, y: 160, w: 380, h: 380 },
];
