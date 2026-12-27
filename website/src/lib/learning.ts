/**
 * The two rules the backend applies when it writes a new deck, ported so the page can show
 * them working on the visitor's own swipes. Keep in step with backend-swipey/app/services.
 */
import type { Idea } from "./ideas";

const STOPWORDS = new Set(
  (
    "the a an and or to of in on for with review video phone game live first look best " +
    "this that your you it is are how why what"
  ).split(" "),
);

/** Up to three topics to avoid, taken from a skipped idea's tags (feedback.py). */
export function markers(idea: Pick<Idea, "tags">): string[] {
  const words = idea.tags.map((tag) => tag.replace(/^#/, "").toLowerCase());
  return [...new Set(words)].filter((word) => word && !STOPWORDS.has(word)).slice(0, 3);
}

/** Every topic the next deck should avoid, oldest skip first. */
export const avoidList = (skipped: Idea[]): string[] => [...new Set(skipped.flatMap(markers))];

/** Ideas whose keywords overlap this much with an earlier one are dropped (dedup.py). */
export const DUPLICATE_THRESHOLD = 0.6;

export function overlap(a: string[], b: string[]): number {
  const shared = a.filter((word) => b.includes(word)).length;
  const total = new Set([...a, ...b]).size;
  return total === 0 ? 0 : shared / total;
}
