let a;
let b = null;
let c = "10";
let d = 5;
let e = "";
let f = "0";

console.log(!a || b || e || c);

console.log(!(c == 10));
console.log(!!(c === 10));
console.log(!(!e));

console.log(c + d);
console.log(c - d);
console.log(c * d);

console.log(c == d + 5);
console.log(c === d + 5); //false because c is string and d+5 is number

let x = !a && (b || e) || d;
console.log(x); // 5 because !a is true and (b || e) is false so it evaluates to d which is 5

let y = c && d && !e && 100;
console.log(y); // 100 because c is true, d is true, !e is true, so it evaluates to 100

let z = !c || e || (d && "JS");
console.log(z); // "JS" because !c is false, e is false, so it evaluates to (d && "JS") which is true && "JS" => "JS"

console.log(!(10 && "Hello" && 0)); // false because 10 && "Hello" && 0 evaluates to 0 which is falsy, so !0 is true

console.log(!!(0 || "" || null || "JavaScript"));// true because 0 || "" || null || "JavaScript" evaluates to "JavaScript" which is truthy, so !!"JavaScript" is true

console.log(!("false" && false) || !!"0"); // true because "false" && false evaluates to false, so !false is true, and !!"0" is also true, so the whole expression is true

console.log((c > d) && !(d > c)); // true because c > d is true and !(d > c) is also true, so the whole expression is true

console.log((c == 10) && (d !== "5") || !e);// true because (c == 10) is true, (d !== "5") is true, and !e is also true, so the whole expression is true

console.log((c === "10" || d > 10) && !b);// true because (c === "10") is true, (d > 10) is false, but !b is true, so the whole expression is true

console.log("20" - 5 + "10");// 15 because "20" - 5 evaluates to 15 (string is coerced to number), and then 15 + "10" results in string concatenation, giving "1510"

console.log("20" + 5 - 10); //  15 because "20" + 5 results in "205" (string concatenation), and then "205" - 10 evaluates to 195 (string is coerced to number), giving 195

console.log(!("10" - 10) || ("5" * 2 === 10));// true because "10" - 10 evaluates to 0 (falsy), so !0 is true, and ("5" * 2 === 10) is also true, so the whole expression is true

console.log(!!("5" + 5) && !(5 === "5"));// true because "5" + 5 results in "55" (truthy), so !!"55" is true, and !(5 === "5") is also true, so the whole expression is true

console.log((!a && !b) || (!e && c));// true because (!a && !b) is true (since a is undefined and b is null), and (!e && c) is also true (since e is an empty string and c is "10"), so the whole expression is true

console.log(!(a || b) && (c && d));// false because !(a || b) is false (since a is undefined and b is null), and (c && d) is true (since c is "10" and d is 5), so the whole expression is false

console.log(!c && d || e && "Hello");// false because !c is false (since c is "10"), d is true (5), e is false (empty string), and "Hello" is true, so the whole expression evaluates to false

console.log((c && !e) || (b && d) || !f);// true because (c && !e) is true (since c is "10" and !e is true), (b && d) is false (since b is null), and !f is false (since f is "0"), so the whole expression evaluates to true

console.log(!(c == "10") || (d < c && !!e));// false because !(c == "10") is false (since c is "10"), (d < c) is true (5 < 10), and !!e is false (since e is an empty string), so the whole expression evaluates to false

