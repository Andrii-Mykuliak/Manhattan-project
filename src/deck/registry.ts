import type { SlideDef } from "./steps";

/** Slide lists by deck name; inputProps carry only the name so Remotion can serialise them. */
const DECKS: Record<string, SlideDef[]> = {};

export const registerDeck = (name: string, slides: SlideDef[]) => {
  DECKS[name] = slides;
};

export const deckSlides = (name: string): SlideDef[] => DECKS[name];
