import React from "react";
import { C, F } from "../deck/theme";
import { mix, POP, SlideDef, useSteps } from "../deck/steps";
import { Bullet, clamp01, Lead, M, Num, Panel, Slide } from "../deck/ui";
import { ACC, Console, Sheet, Text } from "./kit";

/* Example 1: a lamp. */
const Bulb: React.FC<{ x: number; y: number; on: number }> = ({ x, y, on }) => {
  const glow = clamp01(on);
  const fill = `rgba(255,${Math.round(mix(240, 200, glow))},${Math.round(mix(230, 90, glow))},${mix(0.25, 1, glow)})`;
  return (
    <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, pointerEvents: "none" }}>
      <defs>
        <radialGradient id="halo">
          <stop offset="0%" stopColor="#ffd27a" stopOpacity={0.75 * glow} />
          <stop offset="100%" stopColor="#ffd27a" stopOpacity={0} />
        </radialGradient>
      </defs>
      <circle cx={x} cy={y} r={150} fill="url(#halo)" />
      <circle cx={x} cy={y} r={62} fill={fill} stroke={C.text} strokeWidth={4} />
      <path d={`M ${x - 22} ${y + 8} L ${x - 8} ${y - 12} L ${x + 8} ${y + 8} L ${x + 22} ${y - 12}`} fill="none" stroke={glow > 0.5 ? C.rust : C.faint} strokeWidth={4} />
      <rect x={x - 30} y={y + 56} width={60} height={46} fill={C.line} stroke={C.text} strokeWidth={4} />
      <line x1={x - 30} y1={y + 72} x2={x + 30} y2={y + 72} stroke={C.text} strokeWidth={3} />
      <line x1={x - 30} y1={y + 87} x2={x + 30} y2={y + 87} stroke={C.text} strokeWidth={3} />
    </svg>
  );
};

const LampExample: React.FC = () => {
  const { s } = useSteps();
  const on = s(2, 0) - s(3, 0);
  return (
    <Slide title="Приклад 1: лампа">
      <Lead>Стан лампи: увімкнена вона чи ні. Поведінка: перемкнути і запитати, чи світить.</Lead>
      <Sheet
        x={96}
        y={270}
        w={720}
        h={540}
        size={28}
        lh={40}
        code={`
          class Lamp {
          private:
              bool on = false;
          public:
              void toggle() {
                  on = !on;
              }
              bool isOn() const {
                  return on;
              }
          };
        `}
      />
      <Sheet
        x={856}
        y={270}
        w={968}
        h={300}
        title="Використання"
        step={1}
        size={28}
        lh={40}
        code={`
          Lamp lamp;
          [[2~40|lamp.toggle();]]
          std::cout << lamp.isOn() << "\\n";   // 1
          [[3~40|lamp.toggle();]]
          std::cout << lamp.isOn() << "\\n";   // 0
        `}
      />
      <Console
        x={856}
        y={610}
        w={440}
        h={200}
        step={1}
        lines={[
          { text: "1", step: 2, delay: 20 },
          { text: "0", step: 3, delay: 20 },
        ]}
      />
      <div style={{ opacity: clamp01(s(1, 10)) }}>
        <Bulb x={1560} y={680} on={on} />
      </div>
      <Bullet x={96} y={860} w={1728} step={4} size={30}>
        <M>!on</M> дає протилежне значення: <M>true</M> стає <M>false</M>, і навпаки. <M>std::cout</M> друкує <M>true</M> як 1, а <M>false</M> як 0.
      </Bullet>
    </Slide>
  );
};

/* Example 2: a Geiger counter. */
const Dial: React.FC<{ x: number; y: number; value: number; flash: number }> = ({ x, y, value, flash }) => (
  <div
    style={{
      position: "absolute",
      left: x,
      top: y,
      width: 440,
      height: 230,
      boxSizing: "border-box",
      background: `linear-gradient(180deg, ${C.panel2}, ${C.panel})`,
      border: `2px solid ${C.text}`,
      boxShadow: "3px 4px 0 rgba(70,50,20,0.13)",
      padding: "14px 22px",
    }}
  >
    <div style={{ display: "flex", alignItems: "center", gap: 12, fontFamily: F.head, fontWeight: 600, fontSize: 24, letterSpacing: 3, color: C.dim }}>
      <span style={{ width: 16, height: 16, borderRadius: 8, background: flash > 0.1 ? C.red : C.line }} />
      ЛІЧИЛЬНИК ГЕЙГЕРА
    </div>
    <div
      style={{
        marginTop: 14,
        height: 120,
        background: "#1d1b17",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: F.mono,
        fontWeight: 700,
        fontSize: 84,
        letterSpacing: 10,
        color: flash > 0.1 ? "#ffd27a" : "#efe6cf",
      }}
    >
      {String(value).padStart(3, "0")}
    </div>
  </div>
);

const CLICKS = [0, 14, 28];

const CounterExample: React.FC = () => {
  const { s, t } = useSteps();
  let value = 0;
  let since = 999;
  for (const d of CLICKS) {
    const tt = t(2, d);
    if (tt >= 0) {
      value++;
      since = tt;
    }
  }
  const reset = t(3, 10);
  if (reset >= 0) {
    value = 0;
    since = reset;
  }
  const flash = since < 10 ? 1 - since / 10 : 0;
  return (
    <Slide title="Приклад 2: лічильник Гейгера">
      <Lead>Лічильник рахує клацання датчика. Його можна збільшити на одиницю або скинути.</Lead>
      <Sheet
        x={96}
        y={270}
        w={720}
        h={660}
        size={28}
        lh={40}
        code={`
          class Counter {
          private:
              int clicks = 0;
          public:
              void click() {
                  clicks++;
              }
              void reset() {
                  clicks = 0;
              }
              int getClicks() const {
                  return clicks;
              }
          };
        `}
      />
      <Sheet
        x={856}
        y={270}
        w={968}
        h={380}
        title="Використання"
        step={1}
        size={28}
        lh={40}
        code={`
          Counter geiger;
          [[2~50|for (int i = 0; i < 3; i++) {]]
              [[2~50|geiger.click();]]
          [[2~50|}]]
          std::cout << geiger.getClicks() << "\\n";   // 3
          [[3~40|geiger.reset();]]
          std::cout << geiger.getClicks() << "\\n";   // 0
        `}
      />
      <Console
        x={856}
        y={690}
        w={420}
        h={230}
        step={1}
        lines={[
          { text: "3", step: 2, delay: 44 },
          { text: "0", step: 3, delay: 30 },
        ]}
      />
      <div style={{ opacity: clamp01(s(1, 10)) }}>
        <Dial x={1384} y={690} value={value} flash={flash} />
      </div>
    </Slide>
  );
};

/* Example 3: a rectangle with a constructor and two computed values. */
const RW = 3;
const RH = 4;
const SQ = 58;

const Grid: React.FC<{ x: number; y: number }> = ({ x, y }) => {
  const { s, lin } = useSteps();
  const per = lin(3, 0, 50);
  const L = 2 * (RW + RH) * SQ;
  return (
    <>
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, pointerEvents: "none", opacity: clamp01(s(1, 10)) }}>
        {Array.from({ length: RW * RH }, (_, i) => {
          const cx = i % RW;
          const cy = Math.floor(i / RW);
          const p = clamp01(s(2, 4 + i * 3, POP));
          return <rect key={i} x={x + cx * SQ + 4} y={y + cy * SQ + 4} width={SQ - 8} height={SQ - 8} fill={C.blue} opacity={0.22 * p} />;
        })}
        {Array.from({ length: RW + 1 }, (_, i) => (
          <line key={`v${i}`} x1={x + i * SQ} y1={y} x2={x + i * SQ} y2={y + RH * SQ} stroke={C.line} strokeWidth={1.5} />
        ))}
        {Array.from({ length: RH + 1 }, (_, i) => (
          <line key={`h${i}`} x1={x} y1={y + i * SQ} x2={x + RW * SQ} y2={y + i * SQ} stroke={C.line} strokeWidth={1.5} />
        ))}
        <rect x={x} y={y} width={RW * SQ} height={RH * SQ} fill="none" stroke={C.text} strokeWidth={3} />
        <rect x={x} y={y} width={RW * SQ} height={RH * SQ} fill="none" stroke={C.red} strokeWidth={6} strokeDasharray={L} strokeDashoffset={L * (1 - per)} />
      </svg>
      <div style={{ position: "absolute", left: x, top: y - 46, width: RW * SQ, textAlign: "center", fontFamily: F.mono, fontWeight: 700, fontSize: 28, color: C.dim, opacity: clamp01(s(1, 10)) }}>3</div>
      <div style={{ position: "absolute", left: x - 40, top: y + (RH * SQ) / 2 - 20, fontFamily: F.mono, fontWeight: 700, fontSize: 28, color: C.dim, opacity: clamp01(s(1, 10)) }}>4</div>
    </>
  );
};

const RectangleExample: React.FC = () => {
  const { s } = useSteps();
  return (
    <Slide title="Приклад 3: прямокутник">
      <Lead>Конструктор задає сторони, а методи обчислюють площу й периметр із поточного стану.</Lead>
      <Sheet
        x={96}
        y={270}
        w={760}
        h={702}
        size={28}
        lh={38}
        code={`
          class Rectangle {
          private:
              double width;
              double height;
          public:
              Rectangle(double w, double h) {
                  width = w;
                  height = h;
              }
              double area() const {
                  return width * height;
              }
              double perimeter() const {
                  return 2 * (width + height);
              }
          };
        `}
      />
      <Sheet
        x={896}
        y={270}
        w={928}
        h={230}
        title="Використання"
        step={1}
        size={28}
        lh={40}
        code={`
          Rectangle r(3, 4);
          [[2~50|std::cout << r.area() << "\\n";]]        // 12
          [[3~50|std::cout << r.perimeter() << "\\n";]]   // 14
        `}
      />
      <Console
        x={896}
        y={530}
        w={400}
        h={200}
        step={1}
        lines={[
          { text: "12", step: 2, delay: 40 },
          { text: "14", step: 3, delay: 46 },
        ]}
      />
      <Grid x={1450} y={530} />
      <Panel x={896} y={800} w={928} h={172} title="Спробуйте самі" color={C.olive} p={s(4, 0)}>
        <Text size={29} mt={2}>
          Змініть конструктор так, щоб від’ємна сторона ставала нулем, як баланс у класі <M>Account</M>.
        </Text>
      </Panel>
    </Slide>
  );
};

const SUMMARY: React.ReactNode[] = [
  <>Клас є типом даних, що описує поля й методи. Об’єкт є екземпляром класу з власними значеннями полів.</>,
  <>Стан об’єкта зберігають поля, а поведінку задають методи, які цей стан читають і змінюють.</>,
  <>
    Інкапсуляція закриває поля словом <M>private</M> і пускає до них лише через <M>public</M> методи, які перевіряють правила.
  </>,
  <>Конструктор задає початковий стан під час створення об’єкта, а деструктор прибирає за ним, коли об’єкт зникає.</>,
  <>
    В об’єкті лежать лише поля. Код методів існує один раз, а свій об’єкт метод знаходить через <M>this</M>.
  </>,
];

const Summary: React.FC = () => {
  const { s } = useSteps();
  return (
    <Slide title="Підсумки">
      {SUMMARY.map((line, i) => {
        const p = s(i + 1, 0, POP);
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: 96,
              top: 210 + i * 154,
              width: 1728,
              display: "flex",
              alignItems: "center",
              gap: 34,
              opacity: clamp01(p),
              transform: `translateX(${(1 - p) * -30}px)`,
            }}
          >
            <Num n={i + 1} color={ACC[i]} size={62} />
            <div style={{ fontFamily: F.body, fontWeight: 700, fontSize: 33, lineHeight: 1.35, color: C.text }}>{line}</div>
          </div>
        );
      })}
    </Slide>
  );
};

export const s6Slides: SlideDef[] = [
  { id: "lamp", title: "Приклад 1: лампа", steps: [70, 50, 50, 50, 40], C: LampExample },
  { id: "counter", title: "Приклад 2: лічильник", steps: [90, 50, 70, 50], C: CounterExample },
  { id: "rectangle", title: "Приклад 3: прямокутник", steps: [90, 50, 60, 70, 40], C: RectangleExample },
];

export const summarySlide: SlideDef = { id: "summary", title: "Підсумки", steps: [30, 40, 40, 40, 40, 40], C: Summary };

