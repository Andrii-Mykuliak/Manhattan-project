import { createRoot } from "react-dom/client";
import DeckApp from "./DeckApp";
import { registerDeck } from "./registry";
import type { SlideDef } from "./steps";

export const mountDeck = (name: string, slides: SlideDef[]) => {
  registerDeck(name, slides);
  document.body.style.margin = "0";
  document.body.style.background = "#1b1a17";
  document.body.style.overflow = "hidden";
  createRoot(document.getElementById("root")!).render(<DeckApp deck={name} />);
};
