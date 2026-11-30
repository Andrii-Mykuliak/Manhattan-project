import React from "react";
import { Composition } from "remotion";
import { SlideRoot } from "../deck/SlideRoot";
import { registerDeck } from "../deck/registry";
import { stopsOf, totalOf } from "../deck/steps";
import { FPS, H, W } from "../deck/theme";
import { SLIDES as MAPS } from "../maps";
import { SLIDES as CLASSES } from "../classes";

const DECKS = { maps: MAPS, classes: CLASSES };
for (const [name, slides] of Object.entries(DECKS)) {
  registerDeck(name, slides);
}

// Remotion Studio: every slide of every deck as its own composition, for scrubbing while designing.
export const Root: React.FC = () => (
  <>
    {Object.entries(DECKS).map(([deck, slides]) =>
      slides.map((s, i) => (
        <Composition
          key={`${deck}-${s.id}`}
          id={`${deck}-s${String(i + 1).padStart(2, "0")}-${s.id}`}
          component={SlideRoot}
          defaultProps={{ deck, index: i, stops: stopsOf(s.steps) }}
          durationInFrames={totalOf(s.steps)}
          fps={FPS}
          width={W}
          height={H}
        />
      )),
    )}
  </>
);
