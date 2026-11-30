import React from "react";
import { BP, C, F } from "../deck/theme";
import { POP, SlideDef, useSteps } from "../deck/steps";
import { A, Arrow, At, Bullet, clamp01, Lead, M, Slide, Stamp } from "../deck/ui";
import { Sheet, useTicked } from "./kit";

/* Bytes of one object: two ints, four bytes each. */
const CELL = 78;

const IntGroup: React.FC<{ x: number; y: number; label: string; ticks: { at: number; d: number; v: string }[]; color: string }> = ({ x, y, label, ticks, color }) => {
  const { v, flash, p } = useTicked(ticks);
  return (
    <div style={{ position: "absolute", left: x, top: y, opacity: clamp01(p) }}>
      <div style={{ display: "flex" }}>
        {[0, 1, 2, 3].map((b) => (
          <div key={b} style={{ width: CELL, height: 70, boxSizing: "border-box", borderTop: `2px solid ${color}`, borderBottom: `2px solid ${color}`, borderLeft: b === 0 ? `2px solid ${color}` : `1px dashed ${color}55`, borderRight: b === 3 ? `2px solid ${color}` : "none", background: `${color}${flash > 0.1 ? "30" : "14"}` }} />
        ))}
      </div>
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: CELL * 4,
          height: 70,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: F.mono,
          fontWeight: 700,
          fontSize: 32,
          color: flash > 0.1 ? C.red : C.text,
        }}
      >
        <span style={{ background: C.panel2, padding: "0 10px" }}>
          {label} = {v}
        </span>
      </div>
    </div>
  );
};

const ObjBytes: React.FC<{ y: number; name: string; xs: { at: number; d: number; v: string }[]; ys: { at: number; d: number; v: string }[]; p: number }> = ({ y, name, xs, ys, p }) => (
  <>
    <div style={{ position: "absolute", left: 960, top: y + 10, fontFamily: F.mono, fontWeight: 700, fontSize: 40, color: C.blue, opacity: clamp01(p) }}>{name}</div>
    <IntGroup x={1030} y={y} label="x" ticks={xs} color={C.blue} />
    <IntGroup x={1030 + CELL * 4} y={y} label="y" ticks={ys} color={C.olive} />
  </>
);

const Layout: React.FC = () => {
  const { s } = useSteps();
  const ruler = clamp01(s(1, 20));
  return (
    <Slide title="Що лежить в об’єкті">
      <Lead>В об’єкті зберігаються лише поля. Код методів існує в програмі один раз для всіх об’єктів.</Lead>
      <Sheet
        x={96}
        y={270}
        w={800}
        h={700}
        size={28}
        lh={40}
        code={`
          class Point {
          private:
              int x = 0;
              int y = 0;
          public:
              void move(int dx, int dy) {
                  x += dx;
                  y += dy;
              }
          };

          @1 Point a;
          @1 Point b;
          @2 a.move(1, 2);
          @2 b.move(5, 7);
        `}
      />
      <div style={{ position: "absolute", left: 960, top: 280, fontFamily: F.head, fontWeight: 600, fontSize: 28, letterSpacing: 3, color: C.dim, opacity: clamp01(s(1, 0)) }}>
        ДАНІ: ПО 8 БАЙТІВ НА ОБ’ЄКТ
      </div>
      <ObjBytes
        y={340}
        name="a"
        p={s(1, 6)}
        xs={[{ at: 1, d: 6, v: "0" }, { at: 2, d: 20, v: "1" }]}
        ys={[{ at: 1, d: 6, v: "0" }, { at: 2, d: 20, v: "2" }]}
      />
      <ObjBytes
        y={470}
        name="b"
        p={s(1, 14)}
        xs={[{ at: 1, d: 14, v: "0" }, { at: 2, d: 36, v: "5" }]}
        ys={[{ at: 1, d: 14, v: "0" }, { at: 2, d: 36, v: "7" }]}
      />
      <div style={{ position: "absolute", left: 1030, top: 552, width: CELL * 8, display: "flex", opacity: ruler }}>
        {["4 байти", "4 байти"].map((t, i) => (
          <div key={i} style={{ width: CELL * 4, textAlign: "center", fontFamily: F.mono, fontWeight: 600, fontSize: 24, color: C.faint }}>
            {t}
          </div>
        ))}
      </div>
      <div style={{ position: "absolute", left: 960, top: 640, fontFamily: F.head, fontWeight: 600, fontSize: 28, letterSpacing: 3, color: C.dim, opacity: clamp01(s(3, 0)) }}>
        КОД ПРОГРАМИ: ОДИН РАЗ
      </div>
      <div
        style={{
          position: "absolute",
          left: 1030,
          top: 690,
          width: CELL * 8,
          height: 90,
          background: `linear-gradient(160deg, ${BP.bg2}, ${BP.bg})`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: F.mono,
          fontWeight: 700,
          fontSize: 34,
          color: BP.kw,
          boxShadow: "4px 5px 0 rgba(40,30,15,0.22)",
          opacity: clamp01(s(3, 4)),
        }}
      >
        Point::move
      </div>
      <Arrow x1={1680} y1={375} x2={1680} y2={720} step={3} delay={16} color={C.dim} curve={-90} dash="8 9" />
      <Arrow x1={1680} y1={505} x2={1680} y2={745} step={3} delay={24} color={C.dim} curve={-50} dash="8 9" />
      <At x={960} y={820} w={864} step={4} size={30}>
        <M>sizeof(Point)</M> повертає розмір об’єкта в байтах. Тут він дорівнює <A>8</A>: метод <M>move</M> розміру не додає.
      </At>
    </Slide>
  );
};

/* this: the hidden parameter that tells a method which object it works on. */
const This: React.FC = () => {
  const { s } = useSteps();
  return (
    <Slide title="Як метод знаходить свій об’єкт">
      <Lead>
        Під час виклику <M>a.move(1, 2)</M> метод отримує прихований параметр <M>this</M>: адресу об’єкта <M>a</M>.
      </Lead>
      <Sheet
        x={96}
        y={280}
        w={820}
        h={330}
        title="Що ми пишемо"
        code={`
          void move(int dx, int dy) {
              x += dx;
              y += dy;
          }
          a.move(1, 2);
        `}
      />
      <Sheet
        x={956}
        y={280}
        w={868}
        h={330}
        title="Як це бачить компілятор"
        step={1}
        code={`
          void move([[2|Point* this]], int dx, int dy) {
              [[3|this->]]x += dx;
              [[3|this->]]y += dy;
          }
          move([[2|&a]], 1, 2);
        `}
      />
      <div style={{ position: "absolute", left: 1610, top: 580 }}>
        <Stamp p={s(1, 40, { damping: 14, stiffness: 260 })} size={30} rotate={-6} double={false}>
          Спрощено
        </Stamp>
      </div>
      <Bullet x={96} y={650} w={1728} step={2} size={30}>
        <M>Point*</M> означає вказівник на <M>Point</M>, тобто адресу об’єкта в пам’яті. <M>&amp;a</M> бере адресу об’єкта <M>a</M>.
      </Bullet>
      <Bullet x={96} y={770} w={1728} step={3} size={30}>
        <M>this-&gt;x</M> читається як «поле x того об’єкта, на який вказує this». Тому один код <M>move</M> працює і з <M>a</M>, і з <M>b</M>.
      </Bullet>
      <Bullet x={96} y={890} w={1728} step={4} size={30}>
        Це модель для розуміння: так написати не можна. Але слово <M>this</M> доступне всередині будь-якого методу.
      </Bullet>
    </Slide>
  );
};

/* Padding: field order changes the size of the object. */
type Byte = { k: "a" | "n" | "b" | "pad" };
const LAYOUT_1: Byte["k"][] = ["a", "pad", "pad", "pad", "n", "n", "n", "n", "b", "pad", "pad", "pad"];
const LAYOUT_2: Byte["k"][] = ["n", "n", "n", "n", "a", "b", "pad", "pad"];
const BYTE_C: Record<Byte["k"], string> = { a: C.blue, n: C.olive, b: C.ochre, pad: C.faint };
const BW = 74;

const Bytes: React.FC<{ x: number; y: number; layout: Byte["k"][]; step: number }> = ({ x, y, layout, step }) => {
  const { s } = useSteps();
  return (
    <div style={{ position: "absolute", left: x, top: y, display: "flex" }}>
      {layout.map((k, i) => {
        const p = s(step, 6 + i * 4, POP);
        const pad = k === "pad";
        const c = BYTE_C[k];
        const first = i === 0 || layout[i - 1] !== k || pad;
        return (
          <div
            key={i}
            style={{
              width: BW,
              height: 78,
              boxSizing: "border-box",
              border: `2px solid ${pad ? C.line : c}`,
              borderLeftWidth: first ? 2 : 0,
              background: pad ? `repeating-linear-gradient(45deg, ${C.line}55 0 6px, transparent 6px 14px)` : `${c}22`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: F.mono,
              fontWeight: 700,
              fontSize: 30,
              color: c,
              opacity: clamp01(p),
              transform: `translateY(${(1 - p) * 16}px)`,
            }}
          >
            {pad ? "" : k}
          </div>
        );
      })}
    </div>
  );
};

const Padding: React.FC = () => {
  const { s } = useSteps();
  return (
    <Slide title="Вирівнювання полів">
      <Lead>Об’єкт буває більшим за суму своїх полів: компілятор вирівнює поля в пам’яті.</Lead>
      <Sheet
        x={96}
        y={270}
        w={620}
        h={310}
        code={`
          class Sample {
              char a;   // 1 байт
              int n;    // 4 байти
              char b;   // 1 байт
          };
        `}
      />
      <Bytes x={790} y={330} layout={LAYOUT_1} step={1} />
      <div style={{ position: "absolute", left: 790, top: 430, fontFamily: F.mono, fontWeight: 600, fontSize: 26, color: C.dim, opacity: clamp01(s(1, 50)) }}>
        заштриховані байти порожні
      </div>
      <div style={{ position: "absolute", left: 1500, top: 440 }}>
        <Stamp p={s(2, 0, { damping: 14, stiffness: 260 })} size={34} rotate={-5} double={false} upper={false}>
          sizeof = 12
        </Stamp>
      </div>
      <Sheet
        x={96}
        y={610}
        w={620}
        h={310}
        step={3}
        code={`
          class Sample {
              int n;
              char a;
              char b;
          };
        `}
      />
      <Bytes x={790} y={670} layout={LAYOUT_2} step={3} />
      <div style={{ position: "absolute", left: 1500, top: 780 }}>
        <Stamp p={s(4, 0, { damping: 14, stiffness: 260 })} size={34} rotate={-5} double={false} upper={false}>
          sizeof = 8
        </Stamp>
      </div>
      <At x={790} y={540} w={1034} step={2} delay={20} size={28}>
        <M>int</M> має починатися з адреси, кратної 4, тому після <M>char</M> компілятор вставляє порожні байти.
      </At>
      <At x={96} y={950} w={1728} step={4} delay={24} size={28} color={C.dim}>
        Числа типові для сучасних комп’ютерів. Стандарт C++ точних розмірів не задає.
      </At>
    </Slide>
  );
};

export const s5Slides: SlideDef[] = [
  { id: "layout", title: "Що лежить в об’єкті", steps: [90, 50, 70, 60, 50], C: Layout },
  { id: "this", title: "Як метод знаходить свій об’єкт", steps: [70, 70, 40, 40, 40], C: This },
  { id: "padding", title: "Вирівнювання полів", steps: [60, 70, 60, 60, 60], C: Padding },
];
