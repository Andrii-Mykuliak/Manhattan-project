import React from "react";
import { C, F } from "../deck/theme";
import { POP, SlideDef, useSteps } from "../deck/steps";
import { A, At, Bullet, Chip, clamp01, Lead, M, Slide, Stamp } from "../deck/ui";
import { Ledger } from "../maps/kit";
import { FieldRow, ObjCard, Sheet } from "./kit";

/* Before structures: one account is scattered over loose variables. */
const Loose: React.FC = () => {
  const { s } = useSteps();
  return (
    <Slide title="Окремі змінні">
      <Lead>Без структур дані одного рахунку розкидані по різних змінних.</Lead>
      <Sheet
        x={96}
        y={270}
        w={1060}
        h={580}
        code={`
          std::string owner1 = "Olena";
          int balance1 = 120;
          std::string owner2 = "Taras";
          int balance2 = 0;

          void deposit([[2|int& balance]], int amount) {
              balance += amount;
          }

          deposit(balance1, 50);
          [[3|deposit(balance2, 50);]]   // хотіли Олені
        `}
      />
      <div style={{ position: "absolute", left: 700, top: 880 }}>
        <Stamp p={s(3, 30, { damping: 14, stiffness: 260 })} size={34} rotate={-6}>
          Плутанина
        </Stamp>
      </div>
      <Bullet x={1196} y={290} w={628} step={1} size={30}>
        Дані одного рахунку лежать в окремих змінних. Пов’язують їх лише схожі назви.
      </Bullet>
      <Bullet x={1196} y={500} w={628} step={2} size={30}>
        <M>int&amp; balance</M> означає посилання: функція змінює саму змінну, а не її копію.
      </Bullet>
      <Bullet x={1196} y={710} w={628} step={3} size={30}>
        Переплутати змінні легко, а компілятор цього <A>не помітить</A>.
      </Bullet>
    </Slide>
  );
};

/* struct groups the fields into one type; the fields stay open. */
const Struct: React.FC = () => {
  const { s } = useSteps();
  return (
    <Slide title="Структура">
      <Lead>
        <M>struct</M> збирає пов’язані поля в один новий тип. Так уміла ще мова C.
      </Lead>
      <Sheet
        x={96}
        y={270}
        w={1000}
        h={650}
        code={`
          struct Account {
              std::string owner;
              int balance;
          };

          @1 Account a;
          @1 a.owner = "Olena";
          @1 a.balance = 120;

          @2 void deposit(Account& acc, int amount) {
          @2     acc.balance += amount;
          @2 }
          @2 deposit(a, 50);
        `}
      />
      <ObjCard x={1136} y={270} w={688} name="a" cls="Account" p={s(1, 8)}>
        <FieldRow name="owner" w={300} ticks={[{ at: 1, d: 16, v: "\"Olena\"" }]} />
        <FieldRow
          name="balance"
          w={300}
          ticks={[
            { at: 1, d: 24, v: "120" },
            { at: 2, d: 36, v: "170" },
            { at: 3, d: 24, v: "-1000" },
          ]}
        />
      </ObjCard>
      <div style={{ position: "absolute", left: 1136, top: 560, opacity: clamp01(s(3, 0)) }}>
        <Chip color={C.red} size={32}>
          a.balance = -1000;
        </Chip>
      </div>
      <div style={{ position: "absolute", left: 1470, top: 640 }}>
        <Stamp p={s(3, 34, { damping: 14, stiffness: 260 })} size={30} rotate={-6} double={false}>
          Ніхто не завадив
        </Stamp>
      </div>
      <Bullet x={1136} y={740} w={688} step={3} delay={40} size={30}>
        Поля структури відкриті: будь-який код може записати в <M>balance</M> що завгодно.
      </Bullet>
    </Slide>
  );
};

/* C++ lets a structure hold functions: methods. */
const Methods: React.FC = () => (
  <Slide title="Методи всередині">
    <Lead>У C++ функцію можна покласти всередину структури. Таку функцію називають методом.</Lead>
    <Sheet
      x={96}
      y={270}
      w={1000}
      h={650}
      code={`
        struct Account {
            std::string owner;
            int balance;

            [[1|void deposit(int amount) {]]
                [[1|balance += amount;]]
            [[1|}]]
        };

        Account a;
        a.owner = "Olena";
        a.balance = 120;
        [[2|a.deposit(50);]]   // 170
      `}
    />
    <Bullet x={1136} y={290} w={688} step={1} size={30}>
      Метод бачить поля свого об’єкта напряму: пишемо <M>balance</M>, а не <M>acc.balance</M>.
    </Bullet>
    <Bullet x={1136} y={490} w={688} step={2} size={30}>
      <M>a.deposit(50)</M> викликає метод для об’єкта <M>a</M>, тож змінюється саме його баланс.
    </Bullet>
    <Bullet x={1136} y={690} w={688} step={3} size={30} color={C.red}>
      Дані й дії тепер разом. Але рядок <M c={C.red}>a.balance = -1000;</M> досі компілюється.
    </Bullet>
  </Slide>
);

/* Where class came from. */
const EVENTS = [
  { year: "1967", name: "Simula 67", text: "Уле-Йохан Даль і Крістен Нюгор вводять класи й об’єкти", c: C.olive },
  { year: "1972", name: "Мова C", text: "struct збирає поля в один тип, але без методів і без захисту", c: C.slate },
  { year: "1979", name: "«C з класами»", text: "Б’ярн Страуструп додає до C класи, методи й контроль доступу", c: C.blue },
  { year: "1983", name: "C++", text: "мова отримує нинішню назву", c: C.red },
];

const History: React.FC = () => {
  const { s, lin } = useSteps();
  const line = lin(1, 0, 40);
  return (
    <Slide title="Звідки взявся class">
      <Lead>Ідею класу C++ узяв із мови Simula, а збирати поля в один тип уміла ще мова C.</Lead>
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, pointerEvents: "none" }}>
        <line x1={120} y1={330} x2={120 + 1680 * line} y2={330} stroke={C.text} strokeWidth={3} />
      </svg>
      {EVENTS.map((e, i) => {
        const p = s(1, 6 + i * 10, POP);
        const x = 96 + i * 440;
        return (
          <div key={e.year} style={{ position: "absolute", left: x, top: 300, width: 410, opacity: clamp01(p), transform: `translateY(${(1 - p) * 20}px)` }}>
            <div style={{ width: 22, height: 22, marginLeft: 14, background: e.c, transform: "rotate(45deg)", border: `3px solid ${C.panel2}` }} />
            <div style={{ marginTop: 14, fontFamily: F.head, fontWeight: 700, fontSize: 52, color: e.c, lineHeight: 1 }}>{e.year}</div>
            <div style={{ marginTop: 6, fontFamily: F.head, fontWeight: 600, fontSize: 32, letterSpacing: 1, textTransform: "uppercase", color: C.text }}>{e.name}</div>
            <div style={{ marginTop: 8, fontFamily: F.body, fontWeight: 700, fontSize: 28, lineHeight: 1.32, color: C.dim }}>{e.text}</div>
          </div>
        );
      })}
      <div style={{ opacity: clamp01(s(2, 0)) }}>
        <Ledger
          x={96}
          y={680}
          cols={[
            { w: 620, head: "У C++" },
            { w: 554, head: "struct" },
            { w: 554, head: "class" },
          ]}
          rows={[
            [<>доступ за замовчуванням</>, <><M>public</M>: усе відкрите</>, <><M>private</M>: усе закрите</>],
            [<>як зазвичай використовують</>, <>прості набори даних</>, <>об’єкти з правилами</>],
          ]}
          rowH={76}
          step={2}
          size={30}
        />
      </div>
      <At x={96} y={942} w={1728} step={4} size={30}>
        Іншої різниці між <M>struct</M> і <M>class</M> у C++ немає. Далі пишемо <M>class</M>.
      </At>
    </Slide>
  );
};

export const s2Slides: SlideDef[] = [
  { id: "loose", title: "Окремі змінні", steps: [70, 40, 40, 70], C: Loose },
  { id: "struct", title: "Структура", steps: [70, 60, 70, 80], C: Struct },
  { id: "methods", title: "Методи всередині", steps: [70, 50, 50, 50], C: Methods },
  { id: "history", title: "Звідки взявся class", steps: [40, 80, 40, 40, 40], C: History },
];
