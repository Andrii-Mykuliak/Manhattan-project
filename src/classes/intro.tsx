import React from "react";
import { BP, C, F } from "../deck/theme";
import { POP, SlideDef, useSteps } from "../deck/steps";
import { At, clamp01, Num, Slide, Stamp } from "../deck/ui";
import { Typed } from "../maps/kit";
import { ACC } from "./kit";

/* One blueprint and the objects printed from it, drawn on the cover. */
const CoverDrawing: React.FC = () => {
  const { s } = useSteps();
  const bp = s(0, 26);
  const objs = [
    { name: "a", owner: "Olena", bal: "120" },
    { name: "b", owner: "Taras", bal: "0" },
    { name: "c", owner: "Iryna", bal: "4500" },
  ];
  return (
    <>
      <div
        style={{
          position: "absolute",
          left: 1170,
          top: 150,
          width: 520,
          height: 300,
          background: `linear-gradient(160deg, ${BP.bg2}, ${BP.bg})`,
          boxShadow: "4px 5px 0 rgba(40,30,15,0.22)",
          opacity: clamp01(bp),
          transform: `rotate(-2deg) translateY(${(1 - bp) * 30}px)`,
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
        <div style={{ position: "absolute", inset: 10, border: `1.5px solid ${BP.edge}` }} />
        <div style={{ position: "absolute", left: 34, top: 26, fontFamily: F.mono, fontWeight: 700, fontSize: 34, lineHeight: 1.5, color: BP.text, whiteSpace: "pre" }}>
          <span style={{ color: BP.kw }}>class</span> <span style={{ color: BP.type }}>Account</span>
          {"\n"}
          <span style={{ color: BP.dim }}>{"  owner   ______\n  balance ______\n  deposit()\n"}</span>
        </div>
      </div>
      {objs.map((o, i) => {
        const p = s(0, 50 + i * 9, POP);
        return (
          <div
            key={o.name}
            style={{
              position: "absolute",
              left: 1120 + i * 200,
              top: 520 + (i % 2) * 40,
              width: 230,
              padding: "12px 18px 16px",
              boxSizing: "border-box",
              background: `linear-gradient(180deg, ${C.panel2}, ${C.panel})`,
              border: `1.5px solid ${C.line}`,
              borderLeft: `7px solid ${C.blue}`,
              boxShadow: "3px 4px 0 rgba(70,50,20,0.13)",
              fontFamily: F.mono,
              fontWeight: 700,
              fontSize: 26,
              lineHeight: 1.4,
              color: C.text,
              opacity: clamp01(p),
              transform: `translateY(${(1 - p) * 40}px) rotate(${(i - 1) * 3}deg)`,
            }}
          >
            <div style={{ color: C.blue, fontSize: 32 }}>{o.name}</div>
            <div>{o.owner}</div>
            <div style={{ color: C.red }}>{o.bal}</div>
          </div>
        );
      })}
    </>
  );
};

/* Title: a declassified report cover. */
const TitleSlide: React.FC = () => {
  const { s } = useSteps();
  return (
    <Slide atom={false}>
      <div style={{ position: "absolute", left: 96, top: 96, fontFamily: F.mono, fontWeight: 600, fontSize: 28, lineHeight: 1.6, color: C.dim }}>
        <div>
          <Typed text="ДОСЬЄ № C++/OOP-01" step={0} delay={4} cps={34} />
        </div>
        <div>
          <Typed text="ТЕМА: СТАН + ПОВЕДІНКА" step={0} delay={24} cps={34} />
        </div>
      </div>
      <At x={90} y={250} step={0} delay={34} size={210} weight={700} font={F.head} style={{ lineHeight: 1.0, letterSpacing: 2 }}>
        КЛАСИ
      </At>
      <At x={94} y={470} step={0} delay={40} size={150} weight={700} font={F.head} style={{ lineHeight: 1.0, letterSpacing: 2 }}>
        В <span style={{ color: C.red }}>C++</span>
      </At>
      <At x={98} y={680} w={960} step={0} delay={50} size={38} weight={700} color={C.text}>
        Від <span style={{ fontFamily: F.mono, color: C.blue, fontSize: 36 }}>struct</span> до <span style={{ fontFamily: F.mono, color: C.blue, fontSize: 36 }}>class</span>: поля, методи, інкапсуляція, конструктор і деструктор
      </At>
      <div style={{ position: "absolute", left: 98, top: 846, width: 900, height: 2, background: C.text, opacity: clamp01(s(0, 56)) }} />
      <At x={98} y={866} step={0} delay={58} size={28} weight={600} font={F.mono} color={C.dim}>
        мініурок для 1 курсу
      </At>
      <CoverDrawing />
      <div style={{ position: "absolute", left: 1260, top: 800 }}>
        <Stamp p={s(0, 84, { damping: 14, stiffness: 260 })} size={64} rotate={-9}>
          Розсекречено
        </Stamp>
      </div>
    </Slide>
  );
};

const AGENDA = ["Клас і об’єкт", "Від структури до класу", "Інкапсуляція", "Конструктор і деструктор", "Об’єкт у пам’яті", "Прості приклади"];

const Agenda: React.FC<{ active?: number }> = ({ active }) => {
  const { s } = useSteps();
  const full = active === undefined;
  return (
    <Slide title="Зміст">
      {AGENDA.map((item, i) => {
        const p = full ? s(0, 8 + i * 5, POP) : 1;
        const on = !full && i === active ? s(0, 10) : 0;
        const dim = full || i === active ? 1 : 0.3;
        const color = ACC[i];
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: 96,
              top: 206 + i * 132,
              width: 1500,
              height: 112,
              display: "flex",
              alignItems: "center",
              gap: 36,
              padding: "0 30px",
              boxSizing: "border-box",
              borderLeft: `8px solid ${on > 0.5 ? color : "transparent"}`,
              background: on > 0.5 ? `${color}14` : undefined,
              opacity: clamp01(p) * dim,
              transform: `translateX(${(1 - p) * -40}px)`,
            }}
          >
            <Num n={i + 1} color={color} size={62} />
            <div style={{ fontFamily: F.body, fontSize: 46, fontWeight: 700, color: C.text, whiteSpace: "nowrap" }}>{item}</div>
          </div>
        );
      })}
    </Slide>
  );
};

export const introSlides: SlideDef[] = [
  { id: "title", title: "Титул", steps: [140], C: TitleSlide },
  { id: "agenda", title: "Зміст", steps: [70], C: () => <Agenda /> },
];

export const agendaSlide = (active: number): SlideDef => ({
  id: `agenda-${active + 1}`,
  title: `Зміст ${active + 1}`,
  steps: [40],
  C: () => <Agenda active={active} />,
});
