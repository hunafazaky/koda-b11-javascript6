// ==================================================
// Built-in Method
// ==================================================
const items = [1, 2, 3, 4, 5];

// 1. Array.foreach()
items.forEach((item) => console.log(item));

// 2. Array.reduce()
const total = items.reduce(
  (accumulator, currentValue) => accumulator + currentValue,
  0
);
console.log(total);

// 3. Array.map()
const newItems1 = items.map((item) => "Rp" + item * 1000 + ",-");
console.table(newItems1);

// 4. Array.find()
const search = items.find((item) => item === 2);
console.log(search);

// 5. Array.splice()
const newItems2 = items.splice(1, 2);
console.log(newItems2);

// ==================================================
const string = "Bogor, Indonesia";

// 6. String.toUpperCase()
console.log(string.toUpperCase());

// 7. String.toLowerCase()
console.log(string.toLowerCase());

// 8. String.repeat()
console.log(string.repeat(5));

// 9. String.concat()
console.log(string.concat(" Jaya"));

// 10. String.includes()
console.log(string.includes("Indo"));

// ==================================================
const number = 2000.5;

// 11. Number.toString()
console.log(number.toString());

// 12. Number.toFixed()
console.log(number.toFixed());

// 13. Number.toExponential()
console.log(number.toExponential());

// ==================================================
const date = new Date();

// 16. Date.getFullYear()
console.log(date.getFullYear());

// 14. Date.getMonth()
console.log(date.getMonth());

// 15. Date.getDay()
console.log(date.getDay());

// 17. Date.getHours()
console.log(date.getHours());

// 18. Date.getMinutes()
console.log(date.getMinutes());

// ==================================================
const regex = /o./;

// 19. RegExp.exec()
console.table(regex.exec(string));

// 20. RegExp.test()
console.log(regex.test(string));

// ==================================================
// Built-in Function
// ==================================================
// 1. isNaN()
console.log(isNaN(200));
console.log(isNaN(NaN));
console.log(isNaN(undefined));
console.log(isNaN(null));

// 2. isFinite()
console.log(isFinite(Infinity));
console.log(isFinite(NaN));
console.log(isFinite(200 / 0));
console.log(isFinite(0 / 200));

// 3. parseInt()
console.log(parseInt("200"));
console.log(parseInt("  1"));
console.log(parseInt("zzz"));
console.log(parseInt("ff", 16));

// 5. setInterval()
const interval = setInterval(() => {
  console.log("This is out every 0.5 second");
}, 500);

// 4. setTimeout()
setTimeout(() => {
  console.log("This is out after 2 second");
  clearInterval(interval);
}, 2000);
