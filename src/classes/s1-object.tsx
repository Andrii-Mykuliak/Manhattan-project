import React from "react";
import { BP, C, F } from "../deck/theme";
import { POP, SlideDef, useSteps } from "../deck/steps";
import { Code } from "../deck/Code";
import { A, Arrow, At, Blueprint, Bullet, Chip, clamp01, Lead, M, Panel, pulse, Slide, Stamp } from "../deck/ui";
import { Ledger } from "../maps/kit";
import { FieldRow } from "./kit";

/* One blueprint, many objects. */
const OBJS = [
  { name: "a", owner: "Olena", bal: "120" },
  { name: "b", owner: "Taras", bal: "0" },
  { name: "c", owner: "Iryna", bal: "4500" },
];

const TypeInstance: React.FC = () => {
  const { s } = useSteps();
  const line = (label: string, value: string) => (
    <div style={{ display: "flex", gap: 20 }}>
      <span style={{ width: 190 }}>{label}</span>
      <span style={{ color: BP.dim }}>{value}</span>
    </div>
  );
  return (
    <Slide title="Клас і об’єкт">
      <Lead>Клас описує новий тип даних. Об’єкт є екземпляром цього типу з власними значеннями.</Lead>
      <Blueprint x={96} y={300} w={640} h={500} title="Креслення" tag="клас" p={s(0, 14)}>
        <div style={{ fontFamily: F.head, fontWeight: 600, fontSize: 44, letterSpacing: 3, color: BP.text, marginTop: 10 }}>РАХУНОК</div>
        <div style={{ height: 2, background: BP.edge, margin: "12px 0 18px" }} />
        <div style={{ fontFamily: F.mono, fontWeight: 700, fontSize: 32, lineHeight: 1.6, color: BP.type }}>
          {line("власник", "________")}
          {line("баланс", "________")}
        </div>
        <div style={{ height: 2, background: BP.edge, margin: "16px 0 18px", opacity: 0.5 }} />
        <div style={{ fontFamily: F.mono, fontWeight: 700, fontSize: 32, lineHeight: 1.6, color: BP.kw }}>
          <div>поповнити(сума)</div>
          <div>зняти(сума)</div>
        </div>
      </Blueprint>
      {OBJS.map((o, i) => {
        const p = s(1, 10 + i * 12, POP);
        return (
          <div
            key={o.name}
            style={{
              position: "absolute",
              left: 880 + i * 318,
              top: 330,
              width: 290,
              height: 360,
              boxSizing: "border-box",
              padding: "16px 24px",
              background: `linear-gradient(180deg, ${C.panel2}, ${C.panel})`,
              border: `1.5px solid ${C.line}`,
              borderTop: `7px solid ${C.blue}`,
              boxShadow: "3px 4px 0 rgba(70,50,20,0.13)",
              opacity: clamp01(p),
              transform: `translateY(${(1 - p) * 30}px)`,
            }}
          >
            <div style={{ fontFamily: F.mono, fontWeight: 700, fontSize: 44, color: C.blue }}>{o.name}</div>
            <div style={{ fontFamily: F.body, fontWeight: 700, fontSize: 26, color: C.dim, marginTop: 16 }}>власник</div>
            <div style={{ fontFamily: F.mono, fontWeight: 700, fontSize: 34, color: C.text }}>{o.owner}</div>
            <div style={{ fontFamily: F.body, fontWeight: 700, fontSize: 26, color: C.dim, marginTop: 16 }}>баланс</div>
            <div style={{ fontFamily: F.mono, fontWeight: 700, fontSize: 34, color: C.red }}>{o.bal}</div>
          </div>
        );
      })}
      {OBJS.map((o, i) => (
        <Arrow key={o.name} x1={740} y1={360} x2={1010 + i * 318} y2={322} step={1} delay={4 + i * 12} color={C.dim} curve={-40 - i * 30} dash="8 9" />
      ))}
      <div style={{ position: "absolute", left: 560, top: 730 }}>
        <Stamp p={s(2, 0, { damping: 14, stiffness: 260 })} size={40} rotate={-6}>
          Тип
        </Stamp>
      </div>
      <div style={{ position: "absolute", left: 1380, top: 716 }}>
        <Stamp p={s(2, 16, { damping: 14, stiffness: 260 })} size={40} rotate={-4}>
          Екземпляри
        </Stamp>
      </div>
      <At x={96} y={860} w={1728} step={3} size={32}>
        Клас один, а об’єктів може бути скільки завгодно. Усі мають <A>однаковий набір</A> полів, але кожен зберігає <A>власні значення</A>.
      </At>
    </Slide>
  );
};

/* Types the students already use: int, std::string. */
const KnownClasses: React.FC = () => {
  return (
    <Slide title="Ви вже користувалися класами">
      <Lead>Тип визначає, що зберігати і що з цим робити. Змінна цього типу є екземпляром.</Lead>
      <Ledger
        x={96}
        y={290}
        cols={[
          { w: 520, head: "Тип" },
          { w: 360, head: "Екземпляр" },
          { w: 848, head: "Що всередині" },
        ]}
        rows={[
          [<M>int</M>, <M>x</M>, <>ціле число, наприклад 42</>],
          [<M>std::string</M>, <M>name</M>, <>символи рядка "Olena" і його довжина</>],
          [<M>Account</M>, <M>a</M>, <>власник і баланс одного рахунку</>],
        ]}
        rowH={84}
        step={1}
        size={31}
        hl={[2]}
      />
      <Blueprint x={96} y={680} w={860} h={250} title="Приклад" p={useSteps().s(4, 0)}>
        <Code
          x={0}
          y={0}
          size={30}
          step={4}
          delay={8}
          stagger={6}
          style={{ position: "relative" }}
          code={`
            std::string name = "Olena";
            std::cout << [[5|name.size()]];   // 5
          `}
        />
      </Blueprint>
      <Bullet x={1000} y={690} w={824} step={5} size={30}>
        <M>std::string</M> теж клас. Запис <M>name.size()</M> викликає його метод <M>size</M>.
      </Bullet>
      <Bullet x={1000} y={830} w={824} step={5} delay={14} size={30}>
        Крапка після імені об’єкта дає доступ до його полів і методів.
      </Bullet>
    </Slide>
  );
};

/* State and behaviour on one account. */
const CALLS = [
  { code: "a.deposit(50)", res: "120 → 170", step: 3 },
  { code: "a.withdraw(30)", res: "170 → 140", step: 4 },
  { code: "a.withdraw(500)", res: "140 лишається", step: 5 },
];

const METHODS = [
  { sig: "deposit(сума)", what: "поповнити рахунок", calls: [3] },
  { sig: "withdraw(сума)", what: "зняти, якщо вистачає", calls: [4, 5] },
  { sig: "getBalance()", what: "повідомити баланс", calls: [] as number[] },
];

const StateBehaviour: React.FC = () => {
  const { s, t } = useSteps();
  return (
    <Slide title="Стан і поведінка">
      <Lead>
        <A c={C.blue}>Стан</A>: значення полів об’єкта. <A>Поведінка</A>: методи, що читають і змінюють цей стан.
      </Lead>
      <Panel x={96} y={290} w={700} h={400} title="Стан" tag="поля об’єкта a" color={C.blue} p={s(1, 0)}>
        <div style={{ marginTop: 10 }}>
          <FieldRow name="owner" w={260} nameW={190} ticks={[{ at: 1, d: 8, v: "\"Olena\"" }]} />
          <FieldRow
            name="balance"
            w={260}
            nameW={190}
            ticks={[
              { at: 1, d: 14, v: "120" },
              { at: 3, d: 30, v: "170" },
              { at: 4, d: 30, v: "140" },
            ]}
          />
        </div>
      </Panel>
      <Panel x={850} y={290} w={974} h={400} title="Поведінка" tag="методи класу Account" color={C.red} p={s(2, 0)}>
        {METHODS.map((m, i) => {
          const glow = Math.max(0, ...m.calls.map((st) => pulse(t(st, 1), 12, 26)));
          return (
            <div
              key={m.sig}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 28,
                marginTop: i === 0 ? 14 : 12,
                padding: "8px 12px",
                background: glow > 0.02 ? `rgba(176,40,31,${0.12 * glow})` : undefined,
                opacity: clamp01(s(2, 8 + i * 8)),
              }}
            >
              <span style={{ width: 330, fontFamily: F.mono, fontWeight: 700, fontSize: 31, color: C.red }}>{m.sig}</span>
              <span style={{ fontFamily: F.body, fontWeight: 700, fontSize: 30, color: C.text }}>{m.what}</span>
            </div>
          );
        })}
      </Panel>
      {CALLS.map((c, i) => {
        const p = s(c.step, 0, POP);
        const refused = i === 2;
        return (
          <div key={c.code} style={{ position: "absolute", left: 96 + i * 590, top: 740, width: 560, opacity: clamp01(p), transform: `translateY(${(1 - p) * 20}px)` }}>
            <Chip color={refused ? C.red : C.blue} size={30}>
              {c.code}
            </Chip>
            <div style={{ marginTop: 14, fontFamily: F.mono, fontWeight: 700, fontSize: 30, color: refused ? C.red : C.text }}>balance: {c.res}</div>
          </div>
        );
      })}
      <div style={{ position: "absolute", left: 1290, top: 852 }}>
        <Stamp p={s(5, 24, { damping: 14, stiffness: 260 })} size={32} rotate={-7} double={false}>
          Відмовлено
        </Stamp>
      </div>
      <At x={96} y={940} w={1728} step={5} delay={40} size={30}>
        Поведінка змінює стан лише за правилами класу: зняти більше, ніж є на рахунку, не вийде.
      </At>
    </Slide>
  );
};

export const s1Slides: SlideDef[] = [
  { id: "type-instance", title: "Клас і об’єкт", steps: [50, 80, 50, 50], C: TypeInstance },
  { id: "known-classes", title: "Ви вже користувалися класами", steps: [40, 40, 40, 40, 50, 50], C: KnownClasses },
  { id: "state-behaviour", title: "Стан і поведінка", steps: [40, 40, 50, 60, 60, 80], C: StateBehaviour },
];
