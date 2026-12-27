import {
  type CSSProperties,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type RefObject,
} from "react";
import { initialState } from "../lib/demo";
import type { Idea } from "../lib/ideas";
import { DEAL_EVENT, REPO_URL } from "../lib/site";
import { useDemo } from "../lib/store";
import { Icon } from "./icons";
import { Phone, type Screen } from "./phone/Phone";

// SSR renders the resting state, so measuring only matters in the browser.
const useBrowserLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

const VISIBLE = 3;

// Cards already on the piles when the page loads have no journey to show.
const opening = initialState();
const openingIds = new Set([...opening.skipped, ...opening.kept].map((idea) => idea.id));

/** An idea that has left the phone. It slides out from behind the frame to its place. */
function PileCard(props: { idea: Idea; slot: number; phone: RefObject<HTMLDivElement | null> }) {
  const ref = useRef<HTMLLIElement>(null);
  useBrowserLayoutEffect(() => {
    const card = ref.current;
    const phone = props.phone.current;
    if (!card || !phone || openingIds.has(props.idea.id)) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const from = phone.getBoundingClientRect();
    const to = card.getBoundingClientRect();
    const dx = from.left + from.width / 2 - (to.left + to.width / 2);
    const dy = from.top + from.height * 0.42 - (to.top + to.height / 2);
    const animation = card.animate(
      [{ translate: `${dx}px ${dy}px`, rotate: "0deg" }, { translate: "0 0" }],
      { duration: 700, easing: "cubic-bezier(0.16, 1, 0.3, 1)" },
    );
    return () => animation.cancel();
    // Only the first appearance of a card is a journey out of the phone.
  }, []);
  return (
    <li ref={ref} style={{ "--slot": props.slot } as CSSProperties}>
      <span>{props.idea.title}</span>
      <small>{props.idea.tags.slice(0, 2).join(" ")}</small>
    </li>
  );
}

function Pile(props: {
  name: "Skipped" | "Kept";
  note: string;
  ideas: Idea[];
  phone: RefObject<HTMLDivElement | null>;
}) {
  const visible = props.ideas.slice(-VISIBLE);
  return (
    <section className={`pile pile-${props.name.toLowerCase()}`} aria-label={`${props.name} ideas`}>
      <p>
        <strong>
          {props.name} {props.ideas.length}
        </strong>{" "}
        {props.note}
      </p>
      <ul style={{ "--count": visible.length } as CSSProperties}>
        {visible.map((idea, slot) => (
          <PileCard key={idea.id} idea={idea} slot={slot} phone={props.phone} />
        ))}
      </ul>
    </section>
  );
}

/** Shows the gesture once: one skip, one save. Any interaction cancels it. */
function useOpeningSwipes(phoneRef: RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    const phone = phoneRef.current;
    if (!phone || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const press = (label: "Skip" | "Save") =>
      phone.querySelector<HTMLButtonElement>(`button[aria-label="${label}"]`)?.click();
    const timers = [setTimeout(() => press("Skip"), 1100), setTimeout(() => press("Save"), 2300)];
    const cancel = () => timers.forEach(clearTimeout);
    const events = ["pointerdown", "keydown", "focusin"] as const;
    events.forEach((name) => phone.addEventListener(name, cancel, { once: true }));
    return () => {
      cancel();
      events.forEach((name) => phone.removeEventListener(name, cancel));
    };
  }, [phoneRef]);
}

export function Hero() {
  const { skipped, kept } = useDemo();
  const [screen, setScreen] = useState<Screen>({ name: "deck" });
  const phone = useRef<HTMLDivElement>(null);

  useOpeningSwipes(phone);

  // Other sections can ask for a fresh deck, e.g. after picking a niche.
  useEffect(() => {
    const showDeck = () => setScreen({ name: "deck" });
    addEventListener(DEAL_EVENT, showDeck);
    return () => removeEventListener(DEAL_EVENT, showDeck);
  }, []);

  return (
    <div className="stage">
      <div className="stage-left">
        <div className="pitch">
          <p>
            Swipey deals content ideas for your niche. Keep one and it writes the script. Skip one
            and the next deck steers away from it.
          </p>
          <a className="button" href={REPO_URL}>
            <Icon name="github" size={20} /> View on GitHub
          </a>
        </div>
        <Pile name="Skipped" note="What to avoid next time." ideas={skipped} phone={phone} />
      </div>

      <div className="phone-slot" id="phone">
        <Phone ref={phone} screen={screen} onScreen={setScreen} />
      </div>

      <div className="stage-right">
        <Pile name="Kept" note="Ready to become scripts." ideas={kept} phone={phone} />
        <p className="preview-note">
          This is the Android app rebuilt for your browser, with sample ideas. Drag a card or use
          the buttons.{" "}
          <button type="button" onClick={() => setScreen({ name: "welcome" })}>
            Start from the welcome screen
          </button>
        </p>
      </div>
    </div>
  );
}
