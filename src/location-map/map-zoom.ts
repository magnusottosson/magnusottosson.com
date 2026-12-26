// The map is one orthographic view centred on Gothenburg, drawn four times,
// so zooming only changes the scale of each drawing and which two are blended.

export const ZOOM_LEVELS = ["Sweden", "Nordics", "Europe", "World"] as const;
export const LEVEL_SCALES = [5200, 2300, 950, 300] as const;

const NEAREST_SCALE = LEVEL_SCALES[0];
const GLOBE_START_SCALE = LEVEL_SCALES[1];
const WORLD_SCALE = LEVEL_SCALES[3];
const LAST_LEVEL = LEVEL_SCALES.length - 1;
const ZOOM_DURATION_MS = 800;
const WORLD_WIDTH_RATIO = 0.42;
const WHEEL_SPEED = 0.012;

export interface MapZoomState {
  level: number;
  canZoomIn: boolean;
  canZoomOut: boolean;
}

const clampUnit = (value: number) => Math.min(1, Math.max(0, value));
const smoothStep = (t: number) => t * t * (3 - 2 * t);
const easeInOut = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const logRatio = (from: number, to: number) => Math.log(from / to);

/** Which drawing shows at a scale, and how far it has faded into the next. */
export function blendAt(scale: number) {
  let index = 0;
  while (index < LAST_LEVEL - 1 && scale <= LEVEL_SCALES[index + 1]!) index++;
  const from = LEVEL_SCALES[index]!;
  const to = LEVEL_SCALES[index + 1]!;
  const blend = smoothStep(
    clampUnit(logRatio(from, scale) / logRatio(from, to)),
  );
  return { index, blend };
}

export function nearestLevel(scale: number, limits: readonly number[]) {
  let nearest = 0;
  limits.forEach((limit, level) => {
    const distance = Math.abs(logRatio(limit, scale));
    if (distance < Math.abs(logRatio(limits[nearest]!, scale))) nearest = level;
  });
  return nearest;
}

/** Calls `onPinch` with how far two fingers have spread since they landed. */
function watchPinch(
  view: HTMLElement,
  signal: AbortSignal,
  handlers: { onStart: () => void; onPinch: (ratio: number) => void },
) {
  const pointers = new Map<number, { x: number; y: number }>();
  let startDistance = 0;
  const distance = () => {
    const [first, second] = [...pointers.values()];
    if (!first || !second) return 0;
    return Math.hypot(first.x - second.x, first.y - second.y);
  };
  const track = (event: PointerEvent) =>
    pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
  const onDown = (event: PointerEvent) => {
    track(event);
    if (pointers.size !== 2) return;
    startDistance = distance();
    handlers.onStart();
  };
  const onMove = (event: PointerEvent) => {
    if (!pointers.has(event.pointerId)) return;
    track(event);
    if (pointers.size !== 2 || !startDistance) return;
    handlers.onPinch(distance() / startDistance);
  };
  const onEnd = (event: PointerEvent) => {
    pointers.delete(event.pointerId);
    startDistance = 0;
  };
  view.addEventListener("pointerdown", onDown, { signal });
  view.addEventListener("pointermove", onMove, { signal });
  for (const type of ["pointerup", "pointercancel", "pointerleave"] as const) {
    view.addEventListener(type, onEnd, { signal });
  }
}

export class MapZoom {
  readonly #view: HTMLElement;
  readonly #onChange: (state: MapZoomState) => void;
  readonly #drawings: SVGGElement[];
  readonly #reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  readonly #listeners = new AbortController();
  #scale: number = NEAREST_SCALE;
  #targetLevel = 0;
  #frame = 0;
  #pinchStartScale = 0;

  constructor(view: HTMLElement, onChange: (state: MapZoomState) => void) {
    this.#view = view;
    this.#onChange = onChange;
    this.#drawings = [...view.querySelectorAll<SVGGElement>("svg > g > g")];
    const { signal } = this.#listeners;
    view.addEventListener("wheel", this.#onWheel, { signal, passive: false });
    watchPinch(view, signal, {
      onStart: () => (this.#pinchStartScale = this.#scale),
      onPinch: (ratio) => this.#setScale(this.#pinchStartScale * ratio),
    });
    addEventListener("resize", this.#onResize, { signal });
    this.#draw();
  }

  step(delta: number) {
    this.#targetLevel = Math.min(
      LAST_LEVEL,
      Math.max(0, this.#targetLevel + delta),
    );
    this.#animateTo(this.#limits()[this.#targetLevel]!);
  }

  destroy() {
    cancelAnimationFrame(this.#frame);
    this.#listeners.abort();
  }

  /** The globe has to fit the window, so the last level shrinks on phones. */
  #worldScale() {
    const width = this.#view.parentElement?.clientWidth ?? 0;
    return Math.min(WORLD_SCALE, width * WORLD_WIDTH_RATIO);
  }

  #limits() {
    return [...LEVEL_SCALES.slice(0, LAST_LEVEL), this.#worldScale()];
  }

  #draw() {
    const scale = this.#scale;
    const { index, blend } = blendAt(scale);
    this.#drawings.forEach((drawing, level) => {
      let opacity = 0;
      if (level === index) opacity = 1 - blend;
      if (level === index + 1) opacity = blend;
      drawing.style.display = opacity > 0.01 ? "block" : "none";
      drawing.style.opacity = String(opacity);
      const levelScale = scale / LEVEL_SCALES[level]!;
      drawing.setAttribute("transform", `scale(${levelScale})`);
    });
    const globe = clampUnit(
      logRatio(GLOBE_START_SCALE, scale) /
        logRatio(GLOBE_START_SCALE, WORLD_SCALE),
    );
    this.#view.style.setProperty("--solid", `${45 + 55 * globe}%`);
    this.#view.style.setProperty("--fade", `${210 - 185 * globe}px`);
    const level = nearestLevel(scale, this.#limits());
    this.#onChange({
      level,
      canZoomIn: scale < NEAREST_SCALE * 0.99,
      canZoomOut: scale > this.#worldScale() * 1.01,
    });
    return level;
  }

  #animateTo(target: number) {
    cancelAnimationFrame(this.#frame);
    const from = Math.log(this.#scale);
    const to = Math.log(target);
    const startedAt = performance.now();
    const tick = (now: number) => {
      const progress = this.#reducedMotion.matches
        ? 1
        : clampUnit((now - startedAt) / ZOOM_DURATION_MS);
      this.#scale = Math.exp(from + (to - from) * easeInOut(progress));
      this.#draw();
      if (progress < 1) this.#frame = requestAnimationFrame(tick);
    };
    tick(startedAt);
  }

  #setScale(value: number) {
    cancelAnimationFrame(this.#frame);
    this.#scale = Math.min(NEAREST_SCALE, Math.max(this.#worldScale(), value));
    this.#targetLevel = this.#draw();
  }

  #onWheel = (event: WheelEvent) => {
    // Browsers report a trackpad pinch as a wheel event with ctrlKey set.
    if (!event.ctrlKey) return;
    event.preventDefault();
    this.#setScale(this.#scale * Math.exp(-event.deltaY * WHEEL_SPEED));
  };

  #onResize = () => {
    const isAtWorld = this.#targetLevel === LAST_LEVEL;
    if (this.#scale < this.#worldScale() || isAtWorld) {
      this.#scale = this.#worldScale();
    }
    this.#draw();
  };
}
