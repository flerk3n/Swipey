import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import type { Direction } from "../../lib/demo";
import type { Idea } from "../../lib/ideas";
import { Icon } from "../icons";
import { PrimaryButton, Tag } from "./ui";

// Gesture numbers from SwipeableCard.kt.
const MAX_ROTATION = 14;
const THRESHOLD_X = 0.32;
const THRESHOLD_Y = 0.28;
const MAX_TINT = 0.6;
const EXIT_MS = 280;

const pose = (x: number, y: number, width: number) =>
  `translate(${x}px, ${y}px) rotate(${(x / width) * MAX_ROTATION}deg)`;

function CardFace({ idea }: { idea: Idea }) {
  return (
    <>
      <p className="ph-eyebrow">{idea.category}</p>
      <p className="ph-title">{idea.title}</p>
      <p className="ph-body">{idea.description}</p>
      <div className="ph-tags">
        {idea.tags.map((tag) => (
          <Tag key={tag} text={tag} />
        ))}
      </div>
    </>
  );
}

interface Exit {
  idea: Idea;
  direction: Direction;
  x: number;
  y: number;
}

/** A swiped card finishing its way off the screen. */
function ExitingCard({ exit, onDone }: { exit: Exit; onDone: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const card = ref.current!;
    const { offsetWidth: w, offsetHeight: h } = card;
    const { direction, x, y } = exit;
    const end = {
      left: pose(-w * 1.6, y, w),
      right: pose(w * 1.6, y, w),
      up: pose(x, -h * 1.6, w),
    }[direction];
    const animation = card.animate([{ transform: pose(x, y, w) }, { transform: end }], {
      duration: EXIT_MS,
      easing: "cubic-bezier(0.4, 0, 0.6, 1)",
      fill: "forwards",
    });
    animation.onfinish = onDone;
    return () => animation.cancel();
    // Runs once per swiped card; the parent keys this component by swipe.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return (
    <div className={`ph-card is-exiting is-${exit.direction}`} ref={ref} aria-hidden="true">
      <CardFace idea={exit.idea} />
    </div>
  );
}

export function Deck(props: {
  ideas: Idea[];
  savedCount: number;
  generating: boolean;
  onSwipe: (direction: Direction) => void;
  onRefill: () => void;
}) {
  const { ideas, onSwipe } = props;
  const [exits, setExits] = useState<(Exit & { key: number })[]>([]);
  const drag = useRef({ active: false, startX: 0, startY: 0, x: 0, y: 0, scale: 1 });
  const topRef = useRef<HTMLDivElement>(null);
  const swipeCount = useRef(0);
  const top = ideas[0];

  const commit = (direction: Direction, x = 0, y = 0) => {
    if (!top) return;
    setExits((list) => [...list, { idea: top, direction, x, y, key: swipeCount.current++ }]);
    onSwipe(direction);
  };

  const paint = (x: number, y: number) => {
    const card = topRef.current;
    if (!card) return;
    const horizontal = Math.abs(x) >= Math.abs(y);
    const progress = horizontal
      ? Math.abs(x) / (card.offsetWidth * THRESHOLD_X)
      : Math.max(0, -y) / (card.offsetHeight * THRESHOLD_Y);
    card.style.transform = pose(x, y, card.offsetWidth);
    card.style.setProperty("--tint", String(Math.min(1, progress) * MAX_TINT));
    card.dataset.tint = horizontal && x < 0 ? "reject" : "approve";
  };

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    const card = e.currentTarget;
    card.setPointerCapture(e.pointerId);
    card.classList.add("is-dragging");
    drag.current = {
      active: true,
      startX: e.clientX,
      startY: e.clientY,
      x: 0,
      y: 0,
      // The phone is scaled to fit the page, so pointer distances need converting.
      scale: card.getBoundingClientRect().width / card.offsetWidth || 1,
    };
  };

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d.active) return;
    d.x = (e.clientX - d.startX) / d.scale;
    // On touch screens vertical movement scrolls the page, so only sideways swipes count.
    d.y = e.pointerType === "touch" ? 0 : (e.clientY - d.startY) / d.scale;
    paint(d.x, d.y);
  };

  const release = (e: PointerEvent<HTMLDivElement>, cancelled = false) => {
    const d = drag.current;
    if (!d.active) return;
    d.active = false;
    const card = e.currentTarget;
    card.classList.remove("is-dragging");
    const { offsetWidth: w, offsetHeight: h } = card;
    if (!cancelled) {
      if (d.x > w * THRESHOLD_X) return commit("right", d.x, d.y);
      if (d.x < -w * THRESHOLD_X) return commit("left", d.x, d.y);
      if (d.y < -h * THRESHOLD_Y) return commit("up", d.x, d.y);
    }
    paint(0, 0);
  };

  const onKeyDown = (e: KeyboardEvent) => {
    const direction = ({ ArrowLeft: "left", ArrowRight: "right", ArrowUp: "up" } as const)[
      e.key as "ArrowLeft"
    ];
    if (!direction) return;
    e.preventDefault();
    commit(direction);
  };

  const busy = !top;

  return (
    <div className="ph-screen ph-deck">
      <header className="ph-topbar">
        <span className="ph-count" aria-label={`${props.savedCount} saved ideas`}>
          <Icon name="heart" size={20} /> {props.savedCount}
        </span>
        <span className="ph-wordmark">Swipey</span>
      </header>

      <div
        className="ph-stack"
        role="group"
        aria-label="Idea cards. Left arrow skips, up arrow saves, right arrow likes."
        tabIndex={0}
        onKeyDown={onKeyDown}
      >
        {!top && props.generating && (
          <div className="ph-card is-loading" role="status">
            Writing new ideas
          </div>
        )}
        {!top && !props.generating && (
          <div className="ph-empty">
            <p className="ph-title">All caught up</p>
            <p className="ph-body">
              You've swiped every idea in this deck. The next ones will steer clear of what you
              skipped.
            </p>
            <PrimaryButton onClick={props.onRefill} compact>
              Get new ideas
            </PrimaryButton>
          </div>
        )}
        {ideas
          .slice(0, 3)
          .map((idea, depth) => (
            <div
              key={idea.id}
              ref={depth === 0 ? topRef : undefined}
              className="ph-card"
              style={{
                zIndex: 3 - depth,
                transform: depth
                  ? `translateY(${depth * 14}px) scale(${1 - depth * 0.04})`
                  : undefined,
              }}
              aria-hidden={depth > 0}
              onPointerDown={depth === 0 ? onPointerDown : undefined}
              onPointerMove={depth === 0 ? onPointerMove : undefined}
              onPointerUp={depth === 0 ? release : undefined}
              onPointerCancel={depth === 0 ? (e) => release(e, true) : undefined}
            >
              <CardFace idea={idea} />
            </div>
          ))
          .reverse()}
        {exits.map((exit) => (
          <ExitingCard
            key={exit.key}
            exit={exit}
            onDone={() => setExits((list) => list.filter((x) => x.key !== exit.key))}
          />
        ))}
      </div>

      <div className="ph-actions">
        <button
          type="button"
          className="ph-act is-skip"
          aria-label="Skip"
          disabled={busy}
          onClick={() => commit("left")}
        >
          <Icon name="close" size={24} />
        </button>
        <button
          type="button"
          className="ph-act is-save"
          aria-label="Save"
          disabled={busy}
          onClick={() => commit("up")}
        >
          <Icon name="up" size={20} />
        </button>
        <button
          type="button"
          className="ph-act is-like"
          aria-label="Like"
          disabled={busy}
          onClick={() => commit("right")}
        >
          <Icon name="heart" size={24} />
        </button>
      </div>
    </div>
  );
}
