import { useEffect, useState } from "react";
import { GOALS, NICHES } from "../../lib/catalog";
import type { DemoState } from "../../lib/demo";
import type { Idea } from "../../lib/ideas";
import { Icon } from "../icons";
import { IconButton, PrimaryButton, SecondaryButton, Tag, Toggle } from "./ui";

const PERSONA = { tech: "Techie", gaming: "Gamer", fashion: "Fashionista" };

const prefersReducedMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/** The script screen ("Expanded Echo"): write, tag and send one idea. */
export function Echo(props: { idea: Idea; onBack: () => void; onTags: (tags: string[]) => void }) {
  const { idea } = props;
  const [shown, setShown] = useState(0);
  const [writing, setWriting] = useState(false);
  const [notion, setNotion] = useState<"idle" | "sending" | "sent">("idle");
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState("");

  useEffect(() => {
    if (!writing) return;
    const timer = setInterval(() => {
      setShown((n) => {
        const next = Math.min(idea.script.length, n + 3);
        if (next === idea.script.length) setWriting(false);
        return next;
      });
    }, 24);
    return () => clearInterval(timer);
  }, [writing, idea.script.length]);

  useEffect(() => {
    if (notion !== "sending") return;
    const timer = setTimeout(() => setNotion("sent"), 900);
    return () => clearTimeout(timer);
  }, [notion]);

  const generate = () => {
    if (prefersReducedMotion()) return setShown(idea.script.length);
    setShown(0);
    setWriting(true);
  };
  const toggleTag = (tag: string) =>
    props.onTags(
      idea.tags.includes(tag) ? idea.tags.filter((t) => t !== tag) : [...idea.tags, tag],
    );
  const addTag = () => {
    const tag = `#${draft.trim().replace(/^#/, "")}`;
    if (tag.length > 1 && !idea.tags.includes(tag)) props.onTags([...idea.tags, tag]);
    setDraft("");
  };

  return (
    <div className="ph-screen ph-echo">
      <div>
        <IconButton icon="back" label="Back to the deck" onClick={props.onBack} />
      </div>
      <div className="ph-scroll">
        <p className="ph-eyebrow">{idea.category}</p>
        <p className="ph-title">{idea.title}</p>
        <div className={`ph-canvas${shown ? " has-script" : ""}`}>
          {shown ? idea.script.slice(0, shown) : idea.description}
        </div>
        <p className="ph-label">Tags</p>
        <div className="ph-tags">
          {idea.tags.map((tag) => (
            <Tag key={tag} text={tag} selected onClick={() => toggleTag(tag)} />
          ))}
          <button type="button" className="ph-tag is-add" onClick={() => setEditing(true)}>
            <Icon name="plus" size={16} /> Add tag
          </button>
        </div>
      </div>
      <div className="ph-footer">
        <PrimaryButton onClick={generate} disabled={writing}>
          {writing ? "Generating…" : "Generate Content"}
        </PrimaryButton>
        <SecondaryButton onClick={() => setNotion("sending")} disabled={notion !== "idle"}>
          {
            { idle: "Send to Notion", sending: "Sending to Notion…", sent: "Sent to Notion" }[
              notion
            ]
          }
          {notion === "sent" && <Icon name="check" size={18} />}
        </SecondaryButton>
      </div>
      {editing && (
        <form
          className="ph-sheet"
          onSubmit={(e) => {
            e.preventDefault();
            addTag();
          }}
        >
          <p className="ph-sheet-title">Tags</p>
          <div className="ph-tags">
            {idea.tags.map((tag) => (
              <Tag key={tag} text={tag} selected onClick={() => toggleTag(tag)} />
            ))}
          </div>
          <div className="ph-field">
            <input
              aria-label="New tag"
              placeholder="#NewTag"
              maxLength={24}
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
            />
            <button type="submit" aria-label="Add tag">
              <Icon name="plus" />
            </button>
          </div>
          <PrimaryButton onClick={() => setEditing(false)}>Done</PrimaryButton>
        </form>
      )}
    </div>
  );
}

function greeting() {
  const hour = new Date().getHours();
  if (hour >= 5 && hour < 12) return "Good morning,";
  if (hour >= 12 && hour < 17) return "Good afternoon,";
  if (hour >= 17 && hour < 22) return "Good evening,";
  return "Still up,";
}

export function Dashboard(props: {
  state: DemoState;
  onKeepSwiping: () => void;
  onOpen: (id: string) => void;
}) {
  const { kept, goalId, niche } = props.state;
  const goal = GOALS.find((g) => g.id === goalId) ?? GOALS[1];
  const percent = Math.floor((Math.min(kept.length, goal.target) / goal.target) * 100);
  return (
    <div className="ph-screen ph-dash">
      <header className="ph-dash-top">
        <span>
          <Icon name="flame" size={26} />
          {kept.length > 0 && <b aria-label="1 day streak">1</b>}
          <span className="ph-wordmark">Swipey</span>
        </span>
      </header>
      <div className="ph-scroll">
        <p className="ph-title">
          {greeting()} <em>{PERSONA[niche]}</em>
        </p>
        <section className="ph-goal">
          <div className="ph-goal-bar">
            <div className="ph-bar">
              <i style={{ width: `${percent}%` }} />
            </div>
            {percent}%
          </div>
          <div className="ph-goal-row">
            <div>
              <p className="ph-micro">{goal.weekly ? "This week" : "Today"}</p>
              <p className="ph-goal-count">
                <b>{kept.length}</b> / {goal.target}
              </p>
            </div>
            <PrimaryButton onClick={props.onKeepSwiping} compact>
              Keep Swiping
            </PrimaryButton>
          </div>
        </section>
        <p className="ph-loved">Loved Ideas</p>
        {kept.length === 0 && (
          <p className="ph-body">No saved ideas yet. Like a card to add one here.</p>
        )}
        {[...kept]
          .reverse()
          .slice(0, 5)
          .map((idea) => (
            <button
              type="button"
              className="ph-loved-row"
              key={idea.id}
              onClick={() => props.onOpen(idea.id)}
            >
              {idea.title}
              <span>
                <Icon name="play" size={22} />
              </span>
            </button>
          ))}
      </div>
    </div>
  );
}

export function Profile({ state, onSettings }: { state: DemoState; onSettings: () => void }) {
  return (
    <div className="ph-screen ph-profile">
      <span className="ph-avatar">
        <Icon name="person" size={52} />
      </span>
      <p className="ph-title">{PERSONA[state.niche]}</p>
      <Tag text={NICHES.find((n) => n.id === state.niche)?.name ?? ""} />
      <div className="ph-stats">
        <p>
          <b>{state.kept.length}</b> Saved ideas
        </p>
        <p>
          <b>{GOALS.find((g) => g.id === state.goalId)?.title}</b> Goal
        </p>
      </div>
      <button type="button" className="ph-nav-row" onClick={onSettings}>
        <Icon name="settings" />
        <span>Settings</span>
        <Icon name="chevron" />
      </button>
    </div>
  );
}

const SETTINGS = [
  {
    title: "Notifications",
    rows: [
      { id: "push", title: "Push notifications", subtitle: "Idea drops and reminders" },
      { id: "daily", title: "Daily reminder", subtitle: "A nudge to hit your daily target" },
    ],
  },
  { title: "Integrations", rows: [{ id: "notion", title: "Notion", subtitle: null }] },
  {
    title: "Preferences",
    rows: [
      { id: "motion", title: "Reduced motion", subtitle: "Minimise animations across the app" },
    ],
  },
];

export function Settings({ onBack }: { onBack: () => void }) {
  const [on, setOn] = useState<Record<string, boolean>>({ push: true, daily: true, notion: true });
  return (
    <div className="ph-screen ph-settings">
      <header>
        <IconButton icon="back" label="Back to profile" onClick={onBack} />
        <p className="ph-title">Settings</p>
      </header>
      <div className="ph-scroll">
        {SETTINGS.map((section) => (
          <section key={section.title}>
            <p className="ph-micro">{section.title}</p>
            <div>
              {section.rows.map((row) => (
                <div className="ph-setting" key={row.id}>
                  <p>
                    <b>{row.title}</b>
                    <small className={!row.subtitle && on[row.id] ? "is-on" : ""}>
                      {row.subtitle ?? (on[row.id] ? "Connected" : "Not connected")}
                    </small>
                  </p>
                  <Toggle
                    label={row.title}
                    checked={!!on[row.id]}
                    onChange={() => setOn({ ...on, [row.id]: !on[row.id] })}
                  />
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
