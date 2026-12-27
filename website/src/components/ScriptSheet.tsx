import { useState, type ReactNode } from "react";
import { NICHES } from "../lib/catalog";
import { useDemo } from "../lib/store";

/** A kept idea as the page Swipey creates in Notion: title, properties, script. */
export function ScriptSheet({ children }: { children: ReactNode }) {
  const { kept } = useDemo();
  const [chosen, setChosen] = useState<string | null>(null);
  const recent = [...kept].reverse().slice(0, 4);
  const idea = recent.find((k) => k.id === chosen) ?? recent[0];
  if (!idea) return null;
  const properties = [
    ["Niche", NICHES.find((n) => n.id === idea.niche)?.name],
    ["Category", idea.category],
    ["Tags", idea.tags.map((tag) => tag.replace("#", "")).join(", ")],
  ];
  return (
    <div className="script">
      <div className="script-side">
        {children}
        <div className="script-picker" role="group" aria-label="Ideas you kept">
          <p>Your kept ideas</p>
          {recent.map((k) => (
            <button
              type="button"
              key={k.id}
              aria-pressed={k.id === idea.id}
              onClick={() => setChosen(k.id)}
            >
              {k.title}
            </button>
          ))}
        </div>
      </div>
      <article className="sheet" key={idea.id}>
        <h3>{idea.title}</h3>
        <dl>
          {properties.map(([name, value]) => (
            <div key={name}>
              <dt>{name}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        {idea.script.split("\n\n").map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </article>
    </div>
  );
}
