# Rule Engine

A flexible **rule engine (zero dependencies)** for evaluating dynamic conditions and executing actions on records. Perfect for validation, automation, and configurable workflows.

---

## 🚀 Features

* Evaluate **simple and composite conditions** (`and`, `or`, `not`).
* Support for **dynamic expressions** with placeholders (`{{field}}`).
* Built-in actions:

  * `throw`: throw an error when a rule is violated.
  * `log`: log custom messages.
  * `setField`: update record fields.
  * `callFunction`: execute custom functions.
  * `callWebhook`: send payloads to webhooks.
* Fully extensible: register your own **conditions** and **actions**.
* **Asynchronous support** for API calls and external tasks.
* **Zero dependencies**, works out-of-the-box in any TypeScript/Node.js project.

---

## 📦 Installation

```bash
# Using npm
npm install scriba-rule-engine

# Using yarn
yarn add scriba-rule-engine
```

---

## ⚙️ Core Types

```ts
type Condition = {
  type?: string;
  field?: string;
  value?: any;
  valueFrom?: string;
  expression?: string;
  and?: Condition[];
  or?: Condition[];
  not?: Condition;
};

type ActionPayload = Record<string, any>;

type ActionFn = (params: { record: any; payload: ActionPayload }) => Promise<void> | void;

type Rule = {
  conditions: Condition | Condition[];
  actions: Array<{ type: string } & ActionPayload>;
};
```

---

## 💡 Usage Example

```ts
import { RuleEngine, defaultConditions, defaultActions } from "scriba-rule-engine";

const engine = new RuleEngine({
  conditions: defaultConditions,
  actions: defaultActions,
});

const record = { name: "Alice", age: 25, status: "active" };

const rules = [
  {
    conditions: { type: "greaterThan", field: "age", value: 18 },
    actions: [
      { type: "log", message: "User {{name}} is an adult" },
      { type: "setField", field: "verified", value: true }
    ]
  },
  {
    conditions: { type: "fieldExists", field: "status" },
    actions: [
      { type: "callFunction", fn: async (r) => console.log("Processing", r.name) }
    ]
  }
];

await engine.applyRules(record, rules);

console.log(record);
// { name: "Alice", age: 25, status: "active", verified: true }
```

---

## 🛠️ Adding Custom Conditions or Actions

```ts
engine.registerCondition("isEven", (record, cond) => record[cond.field!] % 2 === 0);

engine.registerAction("customAction", async ({ record }) => {
  console.log("Custom action executed for:", record);
});
```

---

## 🔗 Built-in Conditions and Actions

**Conditions:**

* `greaterThan`, `lessThan`, `equals`, `notEquals`
* `fieldExists`, `fieldNull`
* `inList`, `notInList`
* `matchesRegex`, `expression`

**Actions:**

* `throw`, `log`, `setField`, `callFunction`, `callWebhook`