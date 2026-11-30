import React from "react";
import { BP, C, F } from "../deck/theme";
import { POP, useSteps } from "../deck/steps";
import { Code } from "../deck/Code";
import { Blueprint, clamp01 } from "../deck/ui";

/** Section accents for this lecture, in agenda order. */
export const ACC = [C.red, C.blue, C.olive, C.ochre, C.slate, C.teal];

export const Text: React.FC<{ children: React.ReactNode; mt?: number; size?: number; color?: string }> = ({ children, mt = 0, size = 30, color = C.text }) => (
  <div style={{ fontFamily: F.body, fontWeight: 700, fontSize: size, lineHeight: 1.36, color, marginTop: mt }}>{children}</div>
);

/** A blueprint sheet holding one code block. */
export const Sheet: React.FC<{
  x: number;
  y: number;
  w: number;
  h: number;
  code: string;
  title?: React.ReactNode;
  tag?: React.ReactNode;
  step?: number;
  delay?: number;
  stagger?: number;
  size?: number;
  lh?: number;
}> = ({ x, y, w, h, code, title = "Приклад", tag, step = 0, delay = 14, stagger = 4, size = 29, lh }) => {
  const { s } = useSteps();
  return (
    <Blueprint x={x} y={y} w={w} h={h} title={title} tag={tag} p={s(step, Math.max(0, delay - 8))}>
      <Code x={0} y={0} size={size} lh={lh} step={step} delay={delay} stagger={stagger} style={{ position: "relative" }} code={code} />
    </Blueprint>
  );
};

export type Tick = { at: number; d: number; v: string };

/** Value that changes at given steps; returns the current value and a short flash after each change. */
export const useTicked = (ticks: Tick[]) => {
  const { t, s } = useSteps();
  const first = ticks[0];
  const shown = t(first.at, first.d) >= 0;
  const p = shown ? s(first.at, first.d, POP) : 0;
  let v = first.v;
  let since = 999;
  for (const q of ticks.slice(1)) {
    const tt = t(q.at, q.d);
    if (tt >= 0) {
      v = q.v;
      since = tt;
    }
  }
  const flash = since < 18 ? 1 - since / 18 : 0;
  return { v, flash, p, shown };
};

/** One field of an object card: name on the left, a value box on the right that flashes on change. */
export const FieldRow: React.FC<{ name: string; ticks: Tick[]; w?: number; nameW?: number; size?: number; color?: string }> = ({
  name,
  ticks,
  w = 220,
  nameW = 170,
  size = 30,
  color = C.text,
}) => {
  const { v, flash, p } = useTicked(ticks);
  const hot = flash > 0.1;
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 16, opacity: clamp01(p), marginTop: 12 }}>
      <span style={{ width: nameW, fontFamily: F.mono, fontWeight: 700, fontSize: size, color: C.dim }}>{name}</span>
      <span
        style={{
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          width: w,
          height: size * 1.7,
          border: `2px solid ${hot ? C.red : color}`,
          background: C.panel2,
          color: hot ? C.red : color,
          fontFamily: F.mono,
          fontWeight: 700,
          fontSize: size,
          boxShadow: flash > 0.02 ? `0 0 0 ${6 * flash}px ${C.red}44` : "2px 2px 0 rgba(70,50,20,0.15)",
          whiteSpace: "pre",
        }}
      >
        {v}
      </span>
    </div>
  );
};

/** Object card: a dossier sheet labelled with the variable name and the class it belongs to. */
export const ObjCard: React.FC<{
  x: number;
  y: number;
  w: number;
  h?: number;
  name: string;
  cls: string;
  p: number;
  color?: string;
  children?: React.ReactNode;
}> = ({ x, y, w, h, name, cls, p, color = C.blue, children }) => (
  <div
    style={{
      position: "absolute",
      left: x,
      top: y,
      width: w,
      height: h,
      boxSizing: "border-box",
      background: `linear-gradient(180deg, ${C.panel2}, ${C.panel})`,
      border: `1.5px solid ${C.line}`,
      borderLeft: `8px solid ${color}`,
      boxShadow: "3px 4px 0 rgba(70,50,20,0.13)",
      padding: "14px 24px 20px",
      opacity: clamp01(p),
      transform: `translateY(${(1 - p) * 24}px)`,
    }}
  >
    <div style={{ display: "flex", alignItems: "baseline", gap: 14 }}>
      <span style={{ fontFamily: F.mono, fontWeight: 700, fontSize: 34, color }}>{name}</span>
      <span style={{ fontFamily: F.head, fontWeight: 500, fontSize: 22, letterSpacing: 2, color: C.faint, textTransform: "uppercase" }}>об’єкт {cls}</span>
    </div>
    {children}
  </div>
);

export type OutLine = { text: string; step: number; delay?: number };

/** Program output: a dark terminal sheet whose lines appear at their steps. */
export const Console: React.FC<{ x: number; y: number; w: number; h: number; lines: OutLine[]; title?: string; step?: number; size?: number }> = ({
  x,
  y,
  w,
  h,
  lines,
  title = "Вивід",
  step = 0,
  size = 30,
}) => {
  const { s } = useSteps();
  const p = s(step, 6);
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: w,
        height: h,
        boxSizing: "border-box",
        background: "#1d1b17",
        boxShadow: "4px 5px 0 rgba(40,30,15,0.22)",
        padding: "16px 26px",
        opacity: clamp01(p),
        transform: `translateY(${(1 - p) * 26}px)`,
        overflow: "hidden",
      }}
    >
      <div style={{ fontFamily: F.head, fontWeight: 500, fontSize: 24, letterSpacing: 3, color: "#a39a86", textTransform: "uppercase" }}>{title}</div>
      <div style={{ marginTop: 8, fontFamily: F.mono, fontWeight: 600, fontSize: size, lineHeight: 1.45, color: "#efe6cf", whiteSpace: "pre" }}>
        {lines.map((l, i) => {
          const q = s(l.step, l.delay ?? 0);
          return (
            <div key={i} style={{ opacity: clamp01(q * 1.4) }}>
              {l.text}
            </div>
          );
        })}
      </div>
    </div>
  );
};

/** Inline token styled like the blueprint code, for use on a blueprint background. */
export const BpTok: React.FC<{ children: React.ReactNode; c?: string }> = ({ children, c = BP.text }) => (
  <span style={{ fontFamily: F.mono, fontWeight: 700, color: c }}>{children}</span>
);
