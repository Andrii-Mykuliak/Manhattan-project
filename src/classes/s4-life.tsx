import React from "react";
import { C, F } from "../deck/theme";
import { POP, SlideDef, useSteps } from "../deck/steps";
import { A, Bullet, Chip, clamp01, Lead, M, Panel, Slide, Stamp } from "../deck/ui";
import { Console, FieldRow, ObjCard, Sheet, Text } from "./kit";

/* Constructor: same name as the class, no result type. */
const Constructor: React.FC = () => (
  <Slide title="Конструктор">
    <Lead>Конструктор викликається сам під час створення об’єкта і задає початковий стан.</Lead>
    <Sheet
      x={96}
      y={270}
      w={1020}
      h={650}
      code={`
        class Account {
        private:
            std::string owner;
            int balance;
        public:
            [[1|Account]]([[2|std::string name, int start]]) {
                owner = name;
                balance = 0;
                [[3|if (start > 0) {]]
                    [[3|balance = start;]]
                [[3|}]]
            }
        };
      `}
    />
    <Bullet x={1156} y={280} w={668} step={1} size={30}>
      Ім’я конструктора збігається з ім’ям класу. Типу результату в нього немає, навіть <M>void</M>.
    </Bullet>
    <Bullet x={1156} y={480} w={668} step={2} size={30}>
      Параметри отримують значення, які ми передаємо під час створення об’єкта.
    </Bullet>
    <Bullet x={1156} y={640} w={668} step={3} size={30}>
      Від’ємний початковий баланс стане нулем, тож <A>неправильний рахунок не з’явиться</A>.
    </Bullet>
  </Slide>
);

/* Creating objects with arguments; no arguments no longer compiles. */
const Creation: React.FC = () => {
  const { s } = useSteps();
  return (
    <Slide title="Створення об’єктів">
      <Lead>Аргументи в дужках після імені об’єкта передаються в конструктор.</Lead>
      <Sheet
        x={96}
        y={270}
        w={1000}
        h={300}
        code={`
          @1 Account a("Olena", 120);
          @2 Account b("Taras", -5);
          @3 [[!3@6|Account c;]]                 // помилка
        `}
      />
      <ObjCard x={1136} y={270} w={688} name="a" cls="Account" p={s(1, 16)}>
        <FieldRow name="owner" w={280} ticks={[{ at: 1, d: 24, v: "\"Olena\"" }]} />
        <FieldRow name="balance" w={280} ticks={[{ at: 1, d: 30, v: "120" }]} />
      </ObjCard>
      <ObjCard x={1136} y={500} w={688} name="b" cls="Account" p={s(2, 16)}>
        <FieldRow name="owner" w={280} ticks={[{ at: 2, d: 24, v: "\"Taras\"" }]} />
        <FieldRow name="balance" w={280} ticks={[{ at: 2, d: 30, v: "0" }]} />
      </ObjCard>
      <div style={{ position: "absolute", left: 1652, top: 606 }}>
        <Stamp p={s(2, 44, { damping: 14, stiffness: 260 })} size={28} rotate={-7} double={false}>
          -5 → 0
        </Stamp>
      </div>
      <Panel x={96} y={750} w={1728} h={230} title="Компілятор" color={C.red} p={s(3, 20)}>
        <div style={{ fontFamily: F.mono, fontWeight: 700, fontSize: 30, color: C.red, marginTop: 8 }}>error: no matching function for call to 'Account::Account()'</div>
        <div style={{ opacity: clamp01(s(3, 40)) }}>
          <Text mt={14}>Конструктор вимагає власника й баланс, тому створити рахунок без них уже не вийде.</Text>
        </div>
      </Panel>
    </Slide>
  );
};

/* Destructor: ~ plus the class name, runs when the object goes away. */
const Destructor: React.FC = () => (
  <Slide title="Деструктор">
    <Lead>
      Деструктор викликається сам, коли об’єкт зникає. Його ім’я: <M>~</M> і назва класу.
    </Lead>
    <Sheet
      x={96}
      y={270}
      w={1000}
      h={610}
      code={`
        class Probe {
        private:
            std::string name;
        public:
            Probe(std::string n) {
                name = n;
                std::cout << "on " << name << "\\n";
            }
            [[1|~Probe()]] {
                std::cout << "off " << name << "\\n";
            }
        };
      `}
    />
    <Bullet x={1136} y={280} w={688} step={0} delay={40} size={30}>
      <M>Probe</M> описує лабораторний датчик, який повідомляє, коли його ввімкнули й вимкнули.
    </Bullet>
    <Bullet x={1136} y={470} w={688} step={1} size={30}>
      Деструктор не має параметрів і типу результату. Викликати його вручну не треба.
    </Bullet>
    <Bullet x={1136} y={660} w={688} step={2} size={30}>
      У справжніх програмах деструктор звільняє ресурси: закриває файл, повертає пам’ять, вимикає пристрій.
    </Bullet>
  </Slide>
);

/* Lifetime: objects live until the end of their block and die in reverse order. */
const ALIVE = [
  { name: "a", born: 1, died: 6 },
  { name: "b", born: 2, died: 3 },
  { name: "c", born: 4, died: 5 },
];

const Lifetime: React.FC = () => {
  const { s } = useSteps();
  return (
    <Slide title="Життя об’єкта">
      <Lead>
        Об’єкт живе до кінця блоку <M>{"{ }"}</M>, у якому його створили. Тоді деструктор спрацьовує сам.
      </Lead>
      <Sheet
        x={96}
        y={270}
        w={760}
        h={420}
        code={`
          int main() {
              [[1~44|Probe a("A");]]
              {
                  [[2~44|Probe b("B");]]
              [[3~44|}]]
              [[4~44|Probe c("C");]]
          [[5|}]]
        `}
      />
      <Console
        x={900}
        y={270}
        w={924}
        h={420}
        lines={[
          { text: "on A", step: 1, delay: 10 },
          { text: "on B", step: 2, delay: 10 },
          { text: "off B", step: 3, delay: 10 },
          { text: "on C", step: 4, delay: 10 },
          { text: "off C", step: 5, delay: 10 },
          { text: "off A", step: 6, delay: 10 },
        ]}
      />
      <div style={{ position: "absolute", left: 96, top: 730, fontFamily: F.head, fontWeight: 600, fontSize: 28, letterSpacing: 3, color: C.dim, opacity: clamp01(s(1, 0)) }}>
        ЖИВІ ОБ’ЄКТИ
      </div>
      {ALIVE.map((o, i) => {
        const p = s(o.born, 10, POP) * (1 - s(o.died, 10));
        return (
          <div key={o.name} style={{ position: "absolute", left: 380 + i * 160, top: 716, opacity: clamp01(p), transform: `scale(${0.7 + 0.3 * clamp01(p)})` }}>
            <Chip color={C.blue} size={34}>
              {o.name}
            </Chip>
          </div>
        );
      })}
      <Bullet x={96} y={830} w={1728} step={6} delay={20} size={30}>
        Об’єкти зникають у зворотному порядку: останній створений зникає першим.
      </Bullet>
      <Bullet x={96} y={920} w={1728} step={6} delay={34} size={30}>
        Тому ресурс, який об’єкт отримав у конструкторі, гарантовано звільниться в деструкторі.
      </Bullet>
    </Slide>
  );
};

export const s4Slides: SlideDef[] = [
  { id: "constructor", title: "Конструктор", steps: [90, 40, 40, 50], C: Constructor },
  { id: "creation", title: "Створення об’єктів", steps: [40, 60, 70, 80], C: Creation },
  { id: "destructor", title: "Деструктор", steps: [90, 40, 40], C: Destructor },
  { id: "lifetime", title: "Життя об’єкта", steps: [60, 50, 50, 50, 50, 50, 80], C: Lifetime },
];
