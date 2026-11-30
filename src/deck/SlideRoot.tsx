import React from "react";
import { deckSlides } from "./registry";
import { startsOf, StepProvider } from "./steps";

export const SlideRoot: React.FC<{ deck: string; index: number; stops?: number[] }> = ({ deck, index }) => {
  const def = deckSlides(deck)[index];
  const Comp = def.C;
  return (
    <StepProvider value={startsOf(def.steps)}>
      <Comp />
    </StepProvider>
  );
};
