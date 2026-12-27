import { useState } from "react";
import { NICHES } from "../lib/catalog";
import { chooseNiche } from "../lib/demo";
import { isDeckNiche } from "../lib/ideas";
import { DEAL_EVENT } from "../lib/site";
import { update } from "../lib/store";

export function NicheWall() {
  const [chosenId, setChosenId] = useState("gaming");
  const niche = NICHES.find((n) => n.id === chosenId)!;

  const deal = () => {
    if (!isDeckNiche(niche.id)) return;
    const id = niche.id;
    update((state) => chooseNiche(state, id));
    dispatchEvent(new Event(DEAL_EVENT));
    document.getElementById("phone")?.scrollIntoView({
      block: "center",
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    });
  };

  return (
    <div className="niches">
      <div className="niche-wall" role="group" aria-label="Niches">
        {NICHES.map((n) => (
          <button
            type="button"
            key={n.id}
            aria-pressed={n.id === chosenId}
            onClick={() => setChosenId(n.id)}
          >
            {n.name}
          </button>
        ))}
      </div>
      <div className="niche-detail" aria-live="polite">
        <h3>{niche.name}</h3>
        <ul>
          {niche.topics.map((topic) => (
            <li key={topic}>{topic}</li>
          ))}
        </ul>
        {isDeckNiche(niche.id) ? (
          <button type="button" className="button" onClick={deal}>
            Deal these cards in the phone
          </button>
        ) : (
          <p>
            No starter deck for this one. With a Gemini key, Swipey writes the first cards when you
            pick it.
          </p>
        )}
      </div>
    </div>
  );
}
