


# 📘 JavaScript Interview Notes — Hoisting & TDZ

This repository contains clear and beginner-friendly explanations of two fundamental JavaScript interview concepts:

* **Hoisting**
* **Temporal Dead Zone (TDZ)**

These are some of the most commonly asked topics in JavaScript interviews.

---

## 🔹 1. What is Hoisting?

**Definition:**
Hoisting is JavaScript’s default behavior of moving **variable and function declarations** to the top of their scope before code execution.

### ✔ How Different Declarations Behave

| Keyword              | Hoisted? | Initialized?        | Value Before Initialization |
| -------------------- | -------- | ------------------- | --------------------------- |
| `var`                | Yes      | Yes                 | `undefined`                 |
| `let`                | Yes      | No (TDZ)            | ❌ ReferenceError            |
| `const`              | Yes      | No (TDZ)            | ❌ ReferenceError            |
| Function Declaration | Yes      | Yes (Full function) | Can be called before        |

---

### ✅ Examples

#### **Example 1: var Hoisting**

```js
console.log(a); // undefined
var a = 10;
```

#### **Example 2: let Hoisting (TDZ)**

```js
console.log(b); // ReferenceError
let b = 20;
```

#### **Example 3: Function Hoisting**

```js
sayHi(); // "Hi"

function sayHi() {
  console.log("Hi");
}
```

#### **Example 4: Function Expression (Not Hoisted Like Functions)**

```js
greet(); // TypeError
var greet = function () {
  console.log("Hello");
};
```

---

## 🔹 2. What is Temporal Dead Zone (TDZ)?

**Definition:**
TDZ is the time between hoisting and initialization where `let` and `const` exist but **cannot be accessed**.

### ❗ Accessing them before initialization gives:

```
ReferenceError
```

### Example:

```js
console.log(x); // ReferenceError
let x = 5;
```

---

## 📝 Summary

* `var` → hoisted + initialized with `undefined`
* `let` & `const` → hoisted but in TDZ (no early access)
* Function declarations → fully hoisted (can be called before)
* Function expressions → **not hoisted with value**

---

## 📂 Purpose of This Repo

✔ Prepare for JavaScript interviews
✔ Understand core concepts with clarity
✔ Get examples you can practice


If you want, I can also create **the GitHub repository name**, **description**, and **tags** for you.
