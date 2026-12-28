// Plays the branch map. The lines draw as soon as the map peeks in, but time
// only counts while all of it is on screen, playing, in a visible tab.
const MERGE_AFTER = 4000;
const STEP = 1200;
const TICK = 100;

const map = document.querySelector<HTMLElement>('[data-map]');
if (map && !matchMedia('(prefers-reduced-motion: reduce)').matches) play(map);

function play(map: HTMLElement) {
  const pause = map.querySelector<HTMLButtonElement>('.pause')!;
  const stop = (kind: string) =>
    [...map.querySelectorAll<HTMLElement>(`[data-kind=${kind}]`)].map((li) => ({
      now: li.querySelector<HTMLElement>('[data-now]')!,
      says: JSON.parse(li.dataset.says!) as string[],
    }));
  const [fixTax] = stop('merged');
  const [wishlist, search] = stop('working');

  let peeking = false;
  let paused = false;
  let shown = 0; // ms the whole map has been on screen
  let steps = 0;
  let last = performance.now();

  const update = () => map.classList.toggle('off', !peeking || paused);

  // A map taller than the screen counts while it fills 90% of the screen.
  const inView = () => {
    const { top, bottom, height } = map.getBoundingClientRect();
    const screen = innerHeight;
    if (height <= screen) return top >= -1 && bottom <= screen + 1;
    return Math.min(bottom, screen) - Math.max(top, 0) >= screen * 0.9;
  };

  const say = ({ now, says }: typeof fixTax, i: number) => {
    now.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 120 }).onfinish = () => {
      now.textContent = says[i % says.length];
      now.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 180 });
    };
  };

  new IntersectionObserver(
    (entries) => {
      peeking = entries.at(-1)!.intersectionRatio >= 0.05;
      update();
    },
    { threshold: 0.05 },
  ).observe(map);

  setInterval(() => {
    const now = performance.now();
    const passed = Math.min(now - last, TICK * 2);
    last = now;
    if (!peeking || paused || document.hidden || !inView()) return;

    shown += passed;
    if (shown >= MERGE_AFTER && map.classList.contains('wip')) {
      map.classList.remove('wip');
      say(fixTax, 1);
    }
    // The two working agents take turns to move on to their next task.
    if (shown < (steps + 1) * STEP) return;
    steps++;
    if (steps % 3 === 1 && steps > 1) say(wishlist, (steps - 1) / 3);
    if (steps % 3 === 2) say(search, (steps + 1) / 3);
  }, TICK);

  pause.hidden = false;
  pause.addEventListener('click', () => {
    paused = !paused;
    map.classList.toggle('still', paused);
    pause.setAttribute('aria-label', paused ? 'Play the animation' : 'Pause the animation');
    update();
  });
}
