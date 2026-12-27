/** The Android app, rebuilt for the browser with sample ideas. See docs/DECISIONS.md. */
import { useEffect, useRef, useState, type Ref } from "react";
import { chooseNiche, refill, setTags, swipe, type Direction } from "../../lib/demo";
import { getState, update, useDemo } from "../../lib/store";
import { Icon, type IconName } from "../icons";
import { Deck } from "./Deck";
import { Onboarding, Welcome } from "./Onboarding";
import { Dashboard, Echo, Profile, Settings } from "./Screens";
import "./phone.css";

export type Screen =
  | { name: "welcome" | "onboarding" | "dashboard" | "deck" | "profile" | "settings" }
  | { name: "echo"; ideaId: string; from: "dashboard" | "deck" };

const TABS: { name: "dashboard" | "deck" | "profile"; label: string; icon: IconName }[] = [
  { name: "dashboard", label: "Dashboard", icon: "grid" },
  { name: "deck", label: "Swipe", icon: "cards" },
  { name: "profile", label: "Profile", icon: "person" },
];

export function Phone({
  screen,
  onScreen: go,
  ref,
}: {
  screen: Screen;
  onScreen: (screen: Screen) => void;
  ref?: Ref<HTMLDivElement>;
}) {
  const state = useDemo();
  const [toast, setToast] = useState<{ text: string; id: number } | null>(null);
  const [generating, setGenerating] = useState(false);
  const toastId = useRef(0);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 2500);
    return () => clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    if (!generating) return;
    const timer = setTimeout(() => {
      update(refill);
      setGenerating(false);
    }, 1400);
    return () => clearTimeout(timer);
  }, [generating]);

  const onSwipe = (direction: Direction) => {
    const [idea] = getState().deck;
    if (!idea) return;
    update((s) => swipe(s, direction));
    if (direction === "right") go({ name: "echo", ideaId: idea.id, from: "deck" });
    if (direction === "up") setToast({ text: "Saved to your ideas", id: toastId.current++ });
  };

  const echoIdea =
    screen.name === "echo" ? state.kept.find((idea) => idea.id === screen.ideaId) : undefined;
  const tab = TABS.some((t) => t.name === screen.name);

  return (
    <div className="ph" ref={ref}>
      <div className="ph-display">
        <div className="ph-status" aria-hidden="true">
          <span>9:41</span>
          <i className="ph-camera" />
          <span className="ph-battery" />
        </div>
        {screen.name === "welcome" && <Welcome onStart={() => go({ name: "onboarding" })} />}
        {screen.name === "onboarding" && (
          <Onboarding
            initial={state}
            onExit={() => go({ name: "welcome" })}
            onFinish={({ niche, goalId }) => {
              update((s) => ({ ...chooseNiche(s, niche), goalId }));
              go({ name: "deck" });
            }}
          />
        )}
        {screen.name === "deck" && (
          <Deck
            ideas={state.deck}
            savedCount={state.kept.length}
            generating={generating}
            onSwipe={onSwipe}
            onRefill={() => setGenerating(true)}
          />
        )}
        {screen.name === "dashboard" && (
          <Dashboard
            state={state}
            onKeepSwiping={() => go({ name: "deck" })}
            onOpen={(ideaId) => go({ name: "echo", ideaId, from: "dashboard" })}
          />
        )}
        {screen.name === "profile" && (
          <Profile state={state} onSettings={() => go({ name: "settings" })} />
        )}
        {screen.name === "settings" && <Settings onBack={() => go({ name: "profile" })} />}
        {screen.name === "echo" && echoIdea && (
          <Echo
            key={echoIdea.id}
            idea={echoIdea}
            onBack={() => go({ name: screen.from })}
            onTags={(tags) => update((s) => setTags(s, echoIdea.id, tags))}
          />
        )}
        {tab && (
          <nav className="ph-nav" aria-label="App screens">
            {TABS.map((t) => (
              <button
                type="button"
                key={t.name}
                aria-label={t.label}
                aria-current={t.name === screen.name ? "page" : undefined}
                onClick={() => go({ name: t.name })}
              >
                <Icon name={t.icon} />
              </button>
            ))}
          </nav>
        )}
        <div className="ph-toast-area" role="status">
          {toast && tab && (
            <p className="ph-toast" key={toast.id}>
              <span>
                <Icon name="check" size={16} />
              </span>
              {toast.text}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
