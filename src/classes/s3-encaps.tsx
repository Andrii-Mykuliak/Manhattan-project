import React from "react";
import { C, F } from "../deck/theme";
import { POP, SlideDef, useSteps } from "../deck/steps";
import { A, Arrow, At, Bullet, Chip, clamp01, Lead, M, Panel, Slide, Stamp } from "../deck/ui";
import { Console, FieldRow, ObjCard, Sheet, Text, useTicked } from "./kit";

/* A value box drawn on the slide, flashing when it changes. */
const ValueBox: React.FC<{ x: number; y: number; w: number; label: string; ticks: { at: number; d: number; v: string }[]; bad?: (v: string) => boolean }> = ({
  x,
  y,
  w,
  label,
  ticks,
  bad,
}) => {
  const { v, flash, p } = useTicked(ticks);
  const wrong = bad ? bad(v) : false;
  const c = wrong ? C.red : C.text;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, textAlign: "center", opacity: clamp01(p) }}>
      <div style={{ fontFamily: F.mono, fontWeight: 700, fontSize: 28, color: C.dim }}>{label}</div>
      <div
        style={{
          marginTop: 8,
          height: 76,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          border: `2.5px solid ${c}`,
          background: wrong ? `${C.red}12` : C.panel2,
          fontFamily: F.mono,
          fontWeight: 700,
          fontSize: 36,
          color: c,
          boxShadow: flash > 0.02 ? `0 0 0 ${7 * flash}px ${C.red}44` : "2px 2px 0 rgba(70,50,20,0.15)",
        }}
      >
        {v}
      </div>
    </div>
  );
};

const Cross: React.FC<{ x: number; y: number; p: number }> = ({ x, y, p }) => (
  <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, pointerEvents: "none", opacity: clamp01(p) }}>
    <g stroke={C.red} strokeWidth={7} strokeLinecap="round">
      <line x1={x - 18} y1={y - 18} x2={x + 18} y2={y + 18} />
      <line x1={x + 18} y1={y - 18} x2={x - 18} y2={y + 18} />
    </g>
  </svg>
);

/* Why hide the fields: open fields get any value; closed ones go through a method. */
const ATTACKS = ["a.balance = -1000;", "a.balance += 999999;", "a.balance = 0;"];

const WhyHide: React.FC = () => {
  const { s } = useSteps();
  return (
    <Slide title="Навіщо приховувати">
      <Lead>Якщо будь-хто може змінити поле, об’єкт не може гарантувати власні правила.</Lead>
      <Panel x={96} y={280} w={840} h={540} title="Поля відкриті" color={C.red} p={s(1, 0)} />
      {ATTACKS.map((a, i) => (
        <div key={a} style={{ position: "absolute", left: 130, top: 400 + i * 120, opacity: clamp01(s(1, 10 + i * 22)) }}>
          <Chip color={C.red} size={28}>
            {a}
          </Chip>
        </div>
      ))}
      {ATTACKS.map((a, i) => (
        <Arrow key={a} x1={530} y1={428 + i * 120} x2={656} y2={560} step={1} delay={16 + i * 22} color={C.red} curve={i === 1 ? 0 : (1 - i) * 30} />
      ))}
      <ValueBox
        x={664}
        y={500}
        w={240}
        label="balance"
        ticks={[
          { at: 1, d: 4, v: "120" },
          { at: 1, d: 30, v: "-1000" },
          { at: 1, d: 52, v: "998999" },
          { at: 1, d: 74, v: "0" },
        ]}
        bad={(v) => v !== "120"}
      />

      <Panel x={984} y={280} w={840} h={540} title="Поля закриті" color={C.olive} p={s(2, 0)} />
      <div
        style={{
          position: "absolute",
          left: 1500,
          top: 400,
          width: 290,
          height: 380,
          border: `6px double ${C.text}`,
          boxSizing: "border-box",
          opacity: clamp01(s(2, 6)),
        }}
      />
      <div style={{ position: "absolute", left: 1450, top: 640, opacity: clamp01(s(2, 6)) }}>
        <Chip color={C.olive} size={26} style={{ background: C.panel2 }}>
          deposit
        </Chip>
      </div>
      <ValueBox x={1555} y={450} w={190} label="balance" ticks={[{ at: 2, d: 10, v: "120" }, { at: 3, d: 40, v: "170" }]} />
      <div style={{ position: "absolute", left: 1020, top: 430, opacity: clamp01(s(2, 18)) }}>
        <Chip color={C.red} size={28}>
          a.balance = -1000;
        </Chip>
      </div>
      <Arrow x1={1360} y1={458} x2={1490} y2={480} step={2} delay={24} color={C.red} />
      <Cross x={1500} y={480} p={s(2, 44)} />
      <div style={{ position: "absolute", left: 1020, top: 640, opacity: clamp01(s(3, 0)) }}>
        <Chip color={C.olive} size={28}>
          a.deposit(50);
        </Chip>
      </div>
      <Arrow x1={1290} y1={668} x2={1444} y2={668} step={3} delay={10} color={C.olive} />
      <Arrow x1={1610} y1={640} x2={1640} y2={570} step={3} delay={28} color={C.olive} curve={-10} />
      <At x={96} y={870} w={1728} step={4} size={32}>
        Правило «баланс не від’ємний» перевіряють в одному місці, усередині класу, а не в кожному рядку програми, що торкається балансу.
      </At>
    </Slide>
  );
};

/* private and public. */
const PublicPrivate: React.FC = () => (
  <Slide title="public і private">
    <Sheet
      x={96}
      y={186}
      w={980}
      h={730}
      code={`
        class Account {
        [[1|private:]]
            int balance = 0;

        [[2|public:]]
            void deposit(int amount) {
                if (amount > 0) {
                    balance += amount;
                }
            }

            int getBalance() [[3|const]] {
                return balance;
            }
        };
      `}
    />
    <Bullet x={1116} y={210} w={708} step={1} size={30}>
      <M>private:</M> усе нижче бачать лише методи цього класу.
    </Bullet>
    <Bullet x={1116} y={340} w={708} step={1} delay={14} size={30}>
      <M>= 0</M> задає початкове значення поля для кожного нового об’єкта.
    </Bullet>
    <Bullet x={1116} y={490} w={708} step={2} size={30}>
      <M>public:</M> усе нижче можна викликати з будь-якого коду.
    </Bullet>
    <Bullet x={1116} y={620} w={708} step={3} size={30}>
      <M>const</M> після дужок обіцяє, що метод лише читає поля і нічого не змінює.
    </Bullet>
    <Bullet x={1116} y={770} w={708} step={4} size={30}>
      <M>getBalance</M> повертає копію значення: прочитати баланс можна, переписати не можна.
    </Bullet>
  </Slide>
);

/* Using the class from outside: methods work, the field does not compile. */
const Usage: React.FC = () => {
  const { s } = useSteps();
  return (
    <Slide title="Ззовні тільки через методи">
      <Lead>Код поза класом працює з об’єктом лише через публічні методи.</Lead>
      <Sheet
        x={96}
        y={270}
        w={1000}
        h={360}
        code={`
          Account a;
          a.deposit(120);
          a.deposit(-50);                 // ігнорується
          std::cout << a.getBalance();    // 120

          @2 [[!2@10|a.balance = -1000;]]              // помилка
        `}
      />
      <ObjCard x={1136} y={270} w={688} name="a" cls="Account" p={s(1, 0)}>
        <FieldRow
          name="balance"
          w={260}
          nameW={190}
          ticks={[
            { at: 1, d: 4, v: "0" },
            { at: 1, d: 24, v: "120" },
          ]}
        />
      </ObjCard>
      <Console x={1136} y={470} w={688} h={160} step={1} lines={[{ text: "120", step: 1, delay: 50 }]} />
      <Panel x={96} y={670} w={1728} h={260} title="Компілятор" color={C.red} p={s(2, 24)}>
        <div style={{ fontFamily: F.mono, fontWeight: 700, fontSize: 30, color: C.red, marginTop: 8 }}>
          error: 'int Account::balance' is private within this context
        </div>
        <div style={{ opacity: clamp01(s(3, 0)) }}>
          <Text mt={16}>Поле закрите, тому програма навіть не збереться. Помилку видно одразу, ще до запуску.</Text>
        </div>
      </Panel>
      <div style={{ position: "absolute", left: 1420, top: 850 }}>
        <Stamp p={s(3, 20, { damping: 14, stiffness: 260 })} size={34} rotate={-5}>
          Доступ заборонено
        </Stamp>
      </div>
    </Slide>
  );
};

/* A method that guards the rule. */
const Withdraw: React.FC = () => (
  <Slide title="Метод із перевіркою">
    <Lead>Методи стережуть правила класу. Зняти більше, ніж є на рахунку, не вийде.</Lead>
    <Sheet
      x={96}
      y={270}
      w={1000}
      h={400}
      title="Метод класу Account"
      code={`
        [[2|bool]] withdraw(int amount) {
            if ([[1|amount <= 0 || amount > balance]]) {
                return false;
            }
            balance -= amount;
            return true;
        }
      `}
    />
    <Sheet
      x={96}
      y={700}
      w={1000}
      h={240}
      title="Виклик"
      step={3}
      delay={10}
      code={`
        if ([[3@20|!]]a.withdraw(500)) {
            std::cout << "Недостатньо коштів\\n";
        }
      `}
    />
    <Bullet x={1136} y={280} w={688} step={1} size={30}>
      <M>||</M> означає «або»: досить, щоб справдилася одна з умов.
    </Bullet>
    <Bullet x={1136} y={430} w={688} step={2} size={30}>
      Метод повертає <M>bool</M>: <M>true</M>, якщо гроші зняли, і <M>false</M>, якщо правило не дозволило.
    </Bullet>
    <Bullet x={1136} y={630} w={688} step={3} size={30}>
      <M>!</M> перед викликом перевертає результат: умова справджується, коли зняти не вдалося.
    </Bullet>
    <Bullet x={1136} y={830} w={688} step={4} size={30} color={C.olive}>
      Перевірка живе в одному місці, і кожне зняття проходить через неї.
    </Bullet>
  </Slide>
);

/* The definition, with a picture of the capsule. */
const DOORS = ["deposit()", "withdraw()", "getBalance()"];
const BENEFITS = [
  { t: "Правила в одному місці", b: "Усі перевірки балансу стоять у методах класу.", c: C.olive },
  { t: "Менше помилок", b: "Зламати стан об’єкта ззовні не дасть компілятор.", c: C.blue },
  { t: "Нутрощі можна змінити", b: "Баланс можна зберігати в копійках, і код ззовні цього не помітить.", c: C.ochre },
];

const Encapsulation: React.FC = () => {
  const { s } = useSteps();
  const cap = s(1, 0);
  return (
    <Slide title="Інкапсуляція">
      <At x={96} y={186} w={1728} step={0} delay={10} size={36}>
        <A>Інкапсуляція</A>: дані й методи, що з ними працюють, зібрані в одному класі, а до даних можна дістатися лише через ці методи.
      </At>
      <div
        style={{
          position: "absolute",
          left: 820,
          top: 340,
          width: 760,
          height: 400,
          borderRadius: 200,
          border: `7px double ${C.text}`,
          boxSizing: "border-box",
          background: `${C.panel2}99`,
          opacity: clamp01(cap),
          transform: `scale(${0.9 + 0.1 * clamp01(cap)})`,
        }}
      />
      <div style={{ position: "absolute", left: 820, top: 300, width: 760, textAlign: "center", fontFamily: F.mono, fontWeight: 700, fontSize: 30, color: C.text, opacity: clamp01(cap) }}>
        class Account
      </div>
      <div
        style={{
          position: "absolute",
          left: 1190,
          top: 440,
          width: 300,
          height: 200,
          border: `2.5px dashed ${C.red}`,
          boxSizing: "border-box",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 10,
          opacity: clamp01(s(1, 12)),
        }}
      >
        <span style={{ fontFamily: F.head, fontWeight: 600, fontSize: 26, letterSpacing: 3, color: C.red }}>PRIVATE</span>
        <span style={{ fontFamily: F.mono, fontWeight: 700, fontSize: 34, color: C.text }}>balance</span>
      </div>
      {DOORS.map((d, i) => (
        <div key={d} style={{ position: "absolute", left: 836 + (i === 1 ? -26 : 20), top: 394 + i * 104, opacity: clamp01(s(1, 20 + i * 6, POP)) }}>
          <Chip color={C.olive} size={28} style={{ background: C.panel2 }}>
            {d}
          </Chip>
        </div>
      ))}
      <div
        style={{
          position: "absolute",
          left: 150,
          top: 470,
          width: 300,
          height: 130,
          border: `2.5px solid ${C.blue}`,
          background: C.panel2,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: F.mono,
          fontWeight: 700,
          fontSize: 34,
          color: C.blue,
          opacity: clamp01(s(2, 0)),
        }}
      >
        main()
      </div>
      {DOORS.map((d, i) => (
        <Arrow key={d} x1={456} y1={535} x2={826 + (i === 1 ? -36 : 10)} y2={420 + i * 104} step={2} delay={10 + i * 8} color={C.olive} curve={(i - 1) * -30} />
      ))}
      <Arrow x1={456} y1={580} x2={990} y2={728} step={3} delay={0} color={C.red} curve={40} dash="10 10" />
      <Cross x={1004} y={738} p={s(3, 20)} />
      {BENEFITS.map((b, i) => (
        <Panel key={b.t} x={96 + i * 588} y={776} w={556} h={224} title={b.t} color={b.c} p={s(4, i * 10, POP)}>
          <Text size={28} mt={4}>
            {b.b}
          </Text>
        </Panel>
      ))}
    </Slide>
  );
};

/* Declaration in the class, definitions outside with Account::. */
const OutsideMethods: React.FC = () => (
  <Slide title="Методи поза класом">
    <Lead>Великі класи описують у два кроки: у класі оголошують методи, а їхні тіла пишуть окремо.</Lead>
    <Sheet
      x={96}
      y={270}
      w={840}
      h={440}
      title="Оголошення"
      tag="Account.h"
      code={`
        class Account {
        private:
            int balance = 0;
        public:
            void deposit(int amount);
            bool withdraw(int amount);
            int getBalance() const;
        };
      `}
    />
    <Sheet
      x={976}
      y={270}
      w={848}
      h={470}
      title="Визначення"
      tag="Account.cpp"
      step={1}
      code={`
        void [[2|Account::]]deposit(int amount) {
            if (amount > 0) {
                balance += amount;
            }
        }

        int [[2|Account::]]getBalance() const {
            return balance;
        }
      `}
    />
    <Bullet x={96} y={790} w={1728} step={2} size={30}>
      <M>Account::</M> каже компілятору, що це метод класу <M>Account</M>, а не окрема функція. Тому всередині видно поле <M>balance</M>.
    </Bullet>
    <Bullet x={96} y={900} w={1728} step={3} size={30}>
      Оголошення показує, що клас уміє, а визначення показує, як саме. Зазвичай вони лежать у файлах <M>.h</M> і <M>.cpp</M>.
    </Bullet>
  </Slide>
);

export const s3Slides: SlideDef[] = [
  { id: "why-hide", title: "Навіщо приховувати", steps: [40, 100, 70, 70, 50], C: WhyHide },
  { id: "public-private", title: "public і private", steps: [90, 50, 40, 40, 40], C: PublicPrivate },
  { id: "usage", title: "Ззовні тільки через методи", steps: [70, 80, 60, 50], C: Usage },
  { id: "withdraw", title: "Метод із перевіркою", steps: [70, 40, 40, 60, 40], C: Withdraw },
  { id: "encapsulation", title: "Інкапсуляція", steps: [50, 50, 50, 50, 60], C: Encapsulation },
  { id: "outside-methods", title: "Методи поза класом", steps: [70, 70, 40, 40], C: OutsideMethods },
];
