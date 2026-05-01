# String Calculator — Ping-Pong TDD Practice

This repo captures a live video lesson practising **ping-pong TDD** with Claude Code.

## What is ping-pong TDD?

Ping-pong TDD is a pairing technique where two people alternate roles:

- **One person writes a failing test**
- **The other writes just enough implementation to make it pass**
- Then you swap

In this session, **Claude wrote the tests** and **the student wrote the implementation**, one small step at a time.

## What we built

A `add(numbers)` function — a classic *String Calculator* kata — that takes a string of numbers and returns their sum.

## The steps we took

| Step | Test | What it proved |
|------|------|----------------|
| 1 | `add("")` → `0` | Empty input returns zero |
| 2 | `add("5")` → `5` | A single number is parsed correctly |
| 3 | `add("1,2")` → `3` | Two numbers separated by a comma are summed |
| 4 | `add("1,2,3")` → `6` | More than two numbers work too |

Each test was written before its implementation. The implementation was only allowed to do the minimum needed to make the current test pass — no solving ahead.

## The implementation

```js
const add = (nums) => {
    listNums = nums.split(',')
    listNumbers = listNums.map(Number);
    return listNumbers.reduce((acc, i) => acc + i, 0);
};
```

## Key TDD lessons from this session

- **Start with the simplest possible case** (empty string) before moving to harder ones.
- **Don't skip ahead** — each test forces you to think about one behaviour at a time.
- **The test drives the design** — the function signature and module export emerged naturally from what the tests needed.
- Small, focused steps build confidence and catch mistakes early.

## Running the tests

```bash
npm test
```
