/** State behind the interactive preview. Pure functions; store.ts makes them observable. */
import { DECKS, type DeckNiche, type Idea } from "./ideas";
import { avoidList, markers } from "./learning";

export type Direction = "left" | "right" | "up";

export interface DemoState {
  niche: DeckNiche;
  goalId: string;
  deck: Idea[];
  skipped: Idea[];
  kept: Idea[];
}

const STARTER_SIZE = 6;

/** Opens with one idea already skipped and one kept, so both piles explain themselves. */
export function initialState(): DemoState {
  const [skipped, kept, ...deck] = DECKS.tech.slice(0, STARTER_SIZE);
  return { niche: "tech", goalId: "ambitious", deck, skipped: [skipped], kept: [kept] };
}

const without = (ideas: Idea[], id: string) => ideas.filter((idea) => idea.id !== id);

export function swipe(state: DemoState, direction: Direction): DemoState {
  const [idea, ...deck] = state.deck;
  if (!idea) return state;
  const skipped = without(state.skipped, idea.id);
  const kept = without(state.kept, idea.id);
  if (direction === "left") skipped.push(idea);
  else kept.push(idea);
  return { ...state, deck, skipped, kept };
}

/** Stands in for the backend writing new ideas: prefers unseen ones that avoid your skips. */
export function refill(state: DemoState): DemoState {
  const all = DECKS[state.niche];
  const seen = new Set([...state.skipped, ...state.kept].map((idea) => idea.id));
  const avoid = new Set(avoidList(state.skipped));
  const unseen = all.filter((idea) => !seen.has(idea.id));
  const steered = unseen.filter((idea) => !markers(idea).some((word) => avoid.has(word)));
  const deck = [steered, unseen, all].find((ideas) => ideas.length > 0) ?? all;
  return { ...state, deck };
}

export function chooseNiche(state: DemoState, niche: DeckNiche): DemoState {
  return { ...state, niche, deck: DECKS[niche].slice(0, STARTER_SIZE) };
}

export function setTags(state: DemoState, id: string, tags: string[]): DemoState {
  return { ...state, kept: state.kept.map((idea) => (idea.id === id ? { ...idea, tags } : idea)) };
}
