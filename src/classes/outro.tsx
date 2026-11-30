import React from "react";
import { AbsoluteFill } from "remotion";
import { BP, C, F } from "../deck/theme";
import { POP, SlideDef, useSteps } from "../deck/steps";
import { Backdrop, clamp01 } from "../deck/ui";
import { useAmbient } from "../deck/clock";

/* One blueprint keeps printing objects: same fields, different values, drifting right. */
const PEOPLE: [string, string][] = [
  ["Olena", "120"],
  ["Taras", "0"],
  ["Iryna", "4500"],
  ["Marko", "75"],
  ["Sofia", "990"],
  ["Petro", "310"],
];
const PERIOD = 2.4;
const TRAVEL = 7.2;
const X0 = 560;
const X1 = 1760;
const LANE = 640;

const Conveyor: React.FC = () => {
  const now = useAmbient();
  const n = Math.floor(now / PERIOD);
  const cards: React.ReactNode[] = [];
  for (let k = Math.max(0, n - 4); k <= n; k++) {
    const local = now - k * PERIOD;
    if (local < 0 || local > TRAVEL) {
      continue;
    }
    const u = local / TRAVEL;
    const x = X0 + (X1 - X0) * u;
    const o = clamp01(local / 0.6) * clamp01((TRAVEL - local) / 1.2);
    const [owner, bal] = PEOPLE[k % PEOPLE.length];
    cards.push(
      <div
        key={k}
        style={{
          position: "absolute",
          left: x - 110,
          top: LANE - 80,
          width: 220,
          padding: "10px 18px 14px",
          boxSizing: "border-box",
          background: `linear-gradient(180deg, ${C.panel2}, ${C.panel})`,
          border: `1.5px solid ${C.line}`,
          borderLeft: `6px solid ${C.blue}`,
          boxShadow: "3px 4px 0 rgba(70,50,20,0.13)",
          fontFamily: F.mono,
          fontWeight: 700,
          fontSize: 24,
          lineHeight: 1.4,
          color: C.text,
          opacity: o,
        }}
      >
        <div style={{ color: C.blue }}>a{k + 1}</div>
        <div>{owner}</div>
        <div style={{ color: C.red }}>{bal}</div>
      </div>,
    );
  }
  const pressing = now % PERIOD < 0.35;
  return (
    <>
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, pointerEvents: "none" }}>
        <line x1={X0 - 20} y1={LANE + 90} x2={X1 + 120} y2={LANE + 90} stroke={C.line} strokeWidth={2} strokeDasharray="10 12" />
      </svg>
      <div
        style={{
          position: "absolute",
          left: 130,
          top: LANE - 120,
          width: 400,
          height: 240,
          background: `linear-gradient(160deg, ${BP.bg2}, ${BP.bg})`,
          boxShadow: pressing ? `0 0 0 5px ${C.red}33` : "4px 5px 0 rgba(40,30,15,0.22)",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: `linear-gradient(${BP.grid} 1px, transparent 1px), linear-gradient(90deg, ${BP.grid} 1px, transparent 1px)`,
            backgroundSize: "32px 32px",
          }}
        />
        <div style={{ position: "absolute", inset: 9, border: `1.5px solid ${BP.edge}` }} />
        <div style={{ position: "absolute", left: 30, top: 26, fontFamily: F.mono, fontWeight: 700, fontSize: 30, lineHeight: 1.5, color: BP.text, whiteSpace: "pre" }}>
          <span style={{ color: BP.kw }}>class</span> <span style={{ color: BP.type }}>Account</span>
          {"\n"}
          <span style={{ color: BP.dim }}>{"  owner\n  balance\n  deposit()"}</span>
        </div>
      </div>
      {cards}
    </>
  );
};

const Outro: React.FC = () => {
  const { s } = useSteps();
  const words = ["Дякую", "за", "увагу!"];
  return (
    <AbsoluteFill style={{ background: C.bg, overflow: "hidden", userSelect: "none" }}>
      <Backdrop />
      <div style={{ opacity: clamp01(s(0, 24)) }}>
        <Conveyor />
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 90, textAlign: "center", fontFamily: F.head, fontWeight: 700, fontSize: 140, letterSpacing: 3, color: C.text }}>
        {words.map((w, i) => {
          const p = s(0, 6 + i * 6, POP);
          return (
            <span key={w} style={{ display: "inline-block", whiteSpace: "pre", opacity: clamp01(p), transform: `translateY(${(1 - p) * 40}px)` }}>
              {w + (i < words.length - 1 ? " " : "")}
            </span>
          );
        })}
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 284, textAlign: "center", fontFamily: F.body, fontStyle: "italic", fontWeight: 400, fontSize: 46, color: C.dim, opacity: clamp01(s(0, 30)) }}>
        Питання?
      </div>
      <div style={{ position: "absolute", right: 96, bottom: 34, fontFamily: F.mono, fontSize: 22, fontWeight: 600, color: C.faint, opacity: clamp01(s(0, 40)) }}>made with Claude Opus 5.5</div>
    </AbsoluteFill>
  );
};

export const outroSlide: SlideDef = { id: "thanks", title: "Дякую за увагу", steps: [480], C: Outro };
