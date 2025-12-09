TASK 1 — Hoisting with var
console.log(a);
var a = 10;
ANSWER → undefined

---

TASK 2 — Hoisting with let
console.log(b);
let b = 20;
ANSWER → ReferenceError (TDZ)

---

TASK 3 — Hoisting with const
console.log(c);
const c = 30;
ANSWER → ReferenceError (TDZ)

---

TASK 4 — Function Declaration Hoisting
test();
function test() {
console.log("Function executed");
}
ANSWER → Function executed

---

TASK 5 — Function Expression (with var)
run();
var run = function() {
console.log("Running...");
};
ANSWER → TypeError: run is not a function

---

TASK 6 — Mixed var and let
console.log(x);
var x = 5;
console.log(y);
let y = 15;
ANSWER →
undefined
ReferenceError

---

TASK 7 — Multiple var declarations
console.log(m);
var m = 1;
var m = 2;
console.log(m);
ANSWER →
undefined
2

---

TASK 8 — Temporal Dead Zone
console.log(p);
let p;
p = 50;
ANSWER → ReferenceError

---

TASK 9 — Hoisting inside a function
function demo() {
console.log(a);
var a = 100;
}
demo();
ANSWER → undefined

---

TASK 10 — Prediction challenge
console.log(k);
var k = 10;
console.log(k);
ANSWER →
undefined