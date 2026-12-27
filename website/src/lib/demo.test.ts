import { describe, expect, it } from "vitest";
import { NICHES } from "./catalog";
import { chooseNiche, initialState, refill, setTags, swipe, type DemoState } from "./demo";
import { DECKS } from "./ideas";
import { avoidList, markers, overlap } from "./learning";

const swipeAll = (state: DemoState, direction: "left" | "right") => {
  while (state.deck.length) state = swipe(state, direction);
  return state;
};

describe("swiping", () => {
  it("moves the top card to the matching pile", () => {
    const start = initialState();
    const [first, second, third] = start.deck;
    const end = swipe(swipe(swipe(start, "left"), "up"), "right");
    expect(end.skipped.at(-1)).toBe(first);
    expect(end.kept.slice(-2)).toEqual([second, third]);
    expect(end.deck).toHaveLength(start.deck.length - 3);
  });

  it("does nothing on an empty deck", () => {
    const empty = { ...initialState(), deck: [] };
    expect(swipe(empty, "left")).toBe(empty);
  });

  it("never shows an idea in both piles", () => {
    let state = swipeAll(refill(swipeAll(initialState(), "left")), "left");
    state = swipeAll(refill(state), "right");
    const kept = new Set(state.kept.map((idea) => idea.id));
    expect(state.skipped.filter((idea) => kept.has(idea.id))).toEqual([]);
  });
});

describe("refill", () => {
  it("leaves out unseen ideas that match a skip", () => {
    // Skipping "Best USB-C accessories" (#Accessories) rules out the unseen accessory idea.
    const state = swipeAll(initialState(), "left");
    const titles = refill(state).deck.map((idea) => idea.title);
    expect(titles).toContain("Why mid-range phones feel flagship now");
    expect(titles).not.toContain("The accessory that fixed my phone's worst flaw");
  });

  it("always has something to deal", () => {
    let state = chooseNiche(initialState(), "gaming");
    for (let i = 0; i < 5; i++) {
      state = refill(swipeAll(state, "left"));
      expect(state.deck.length).toBeGreaterThan(0);
    }
  });
});

describe("learning rules", () => {
  it("takes markers from tags and ignores filler words", () => {
    expect(markers({ tags: ["#Indie", "#Review", "#Indie", "#Roguelike"] })).toEqual([
      "indie",
      "roguelike",
    ]);
    expect(avoidList([DECKS.tech[0], DECKS.tech[0]])).toEqual(["foldable", "longterm"]);
  });

  it("measures keyword overlap like the backend", () => {
    expect(overlap(["a", "b", "c"], ["a", "b", "d"])).toBe(0.5);
    expect(overlap([], [])).toBe(0);
  });
});

it("edits tags on kept ideas only", () => {
  const state = initialState();
  expect(setTags(state, state.kept[0].id, ["#New"]).kept[0].tags).toEqual(["#New"]);
});

it("carries the app's full catalog and complete sample ideas", () => {
  expect(NICHES).toHaveLength(20);
  expect(NICHES.every((niche) => niche.topics.length === 12)).toBe(true);
  for (const idea of Object.values(DECKS).flat()) {
    expect(idea.tags).toHaveLength(3);
    expect(idea.script.length).toBeGreaterThan(200);
  }
});
