import { useState } from "react";
import { GOALS, NICHES } from "../../lib/catalog";
import { isDeckNiche, type DeckNiche } from "../../lib/ideas";
import { Icon } from "../icons";
import { IconButton, PrimaryButton, Tag } from "./ui";

export function Welcome({ onStart }: { onStart: () => void }) {
  return (
    <div className="ph-screen ph-welcome">
      <header className="ph-welcome-head">
        <div>
          <p className="ph-wordmark">Swipey</p>
          <p className="ph-tagline">Swipe. Save. Create.</p>
        </div>
      </header>
      <div className="ph-welcome-art" aria-hidden="true">
        <div className="ph-glass-card">
          <span className="ph-glass-icon">
            <Icon name="bolt" size={16} />
          </span>
          <p className="ph-glass-title">Viral Hook Idea</p>
          <p className="ph-micro">Twitter thread</p>
          <div className="ph-bar">
            <i style={{ width: "70%" }} />
          </div>
          <p className="ph-glass-foot">70% Ready</p>
        </div>
        <div className="ph-lime-card">
          <p>Focus Block: Campaign Launch</p>
          <div>
            <span className="ph-mini-tag">Marketing</span>
            <span className="ph-mini-tag is-violet">
              <Icon name="star" size={12} /> Priority
            </span>
          </div>
        </div>
      </div>
      <p className="ph-welcome-title">
        Take <span>control</span> of your creativity
      </p>
      <button type="button" className="ph-start" onClick={onStart}>
        Get Started
        <span>
          <Icon name="forward" />
        </span>
      </button>
    </div>
  );
}

interface Choice {
  niche: DeckNiche;
  goalId: string;
}

const STEPS = [
  { title: "What do you create?", subtitle: "Pick the niche that fits you best." },
  { title: "Narrow it down", subtitle: "Choose the topics you want ideas for." },
  { title: "Set your pace", subtitle: "How many ideas do you want to commit to?" },
];

export function Onboarding(props: {
  initial: Choice;
  onExit: () => void;
  onFinish: (choice: Choice) => void;
}) {
  const [step, setStep] = useState(0);
  const [niche, setNiche] = useState(props.initial.niche);
  const [goalId, setGoalId] = useState(props.initial.goalId);
  const topicsOf = (id: DeckNiche) => NICHES.find((n) => n.id === id)?.topics ?? [];
  const [topics, setTopics] = useState(() => topicsOf(niche).slice(0, 2));

  const pickNiche = (id: DeckNiche) => {
    setNiche(id);
    setTopics(topicsOf(id).slice(0, 2));
  };
  const toggleTopic = (topic: string) =>
    setTopics((t) => (t.includes(topic) ? t.filter((x) => x !== topic) : [...t, topic]));

  // Niches with a sample deck first; the others are listed as they are in the app.
  const niches = [...NICHES].sort((a, b) => Number(isDeckNiche(b.id)) - Number(isDeckNiche(a.id)));

  return (
    <div className="ph-screen ph-onboarding">
      <div className="ph-steps">
        <IconButton
          icon="back"
          label="Back"
          onClick={() => (step === 0 ? props.onExit() : setStep(step - 1))}
        />
        {STEPS.map((s, i) => (
          <i key={s.title} className={i <= step ? "is-done" : ""} />
        ))}
      </div>
      <p className="ph-title">{STEPS[step].title}</p>
      <p className="ph-subtitle">{STEPS[step].subtitle}</p>
      <div className="ph-scroll" key={step}>
        {step === 0 &&
          niches.map((n) => (
            <button
              type="button"
              key={n.id}
              className="ph-choice"
              aria-pressed={n.id === niche}
              disabled={!isDeckNiche(n.id)}
              onClick={() => isDeckNiche(n.id) && pickNiche(n.id)}
            >
              <span className="ph-emoji">{n.emoji}</span>
              <span>
                <b>{n.name}</b>
                <small>
                  {isDeckNiche(n.id) ? n.topics.slice(0, 3).join(", ") : "Not in this preview"}
                </small>
              </span>
            </button>
          ))}
        {step === 1 && (
          <div className="ph-tags">
            {topicsOf(niche).map((topic) => (
              <Tag
                key={topic}
                text={topic}
                selected={topics.includes(topic)}
                onClick={() => toggleTopic(topic)}
              />
            ))}
          </div>
        )}
        {step === 2 &&
          GOALS.map((goal) => (
            <button
              type="button"
              key={goal.id}
              className="ph-choice"
              aria-pressed={goal.id === goalId}
              onClick={() => setGoalId(goal.id)}
            >
              <span>
                <b>{goal.title}</b>
                <small>{goal.subtitle}</small>
              </span>
            </button>
          ))}
      </div>
      <PrimaryButton
        disabled={step === 1 && topics.length === 0}
        onClick={() => (step < 2 ? setStep(step + 1) : props.onFinish({ niche, goalId }))}
      >
        {step < 2 ? "Continue" : "Start swiping"}
      </PrimaryButton>
    </div>
  );
}
