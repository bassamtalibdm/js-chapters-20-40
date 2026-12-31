// Task 20
var firstNames = ["Ali", "Bilal"];
var lastNames = ["Raza", "Khan"];

for (var i = 0; i < firstNames.length; i++) {
  for (var j = 0; j < lastNames.length; j++) {
    console.log(firstNames[i] + " " + lastNames[j]);
  }
}

// Task 21
var city = prompt("Enter city or course");
alert(city.toUpperCase() + " / " + city.toLowerCase());

// Task 22
var course = "JavaScript";
console.log(course.length);
console.log(course.slice(0, 4));

// Task 23
var msg = "Fix the bug in JavaScript today";
var pos = msg.indexOf("JavaScript");
console.log(pos === -1 ? "Not found" : pos);

// Task 24
var str = "Karachi";
var mid = Math.floor(str.length / 2);
console.log(str.charAt(0), str.charAt(mid), str.charAt(str.length - 1));

// Task 25
var dayText = "This is a bad day. Bad weather too.";
console.log(dayText.replace("bad", "good"));
console.log(dayText.replaceAll("bad", "good")); // sirf exact lowercase "bad" badalta hai

// Mini-Assignment A
var rawName = prompt("Name and note:");
var cleaned = rawName.trim().replace(/spam/gi, "***");
cleaned = cleaned.charAt(0).toUpperCase() + cleaned.slice(1).toLowerCase();
console.log(cleaned);

// Task 26
var testNums = [4.6, 4.2, -2.5];
for (var n = 0; n < testNums.length; n++) {
  var x = testNums[n];
  console.log(x, Math.round(x), Math.floor(x), Math.ceil(x));
}

// Task 27
var dice = Math.floor(Math.random() * 6) + 1;
var otp = Math.floor(Math.random() * 100) + 1;
console.log("dice:", dice, "otp:", otp);

// Task 28
var a = parseInt("45");
var b = parseFloat("19.99");
console.log(a + b);

// Task 29
var numVal = Number("120");
var strVal = (120).toString();
console.log(typeof numVal, typeof strVal);

// Task 30
var bill = 123.45678;
console.log(bill.toFixed(2));

// Mini-Assignment B
var p = parseFloat(prompt("Price:"));
var q = parseInt(prompt("Qty:"));
var total = p * q;
total = total - total * 0.1;
total = total * 1.05;
var coupon = Math.floor(Math.random() * 10) + 1;
alert("Total: " + total.toFixed(2) + " | Coupon: " + coupon);

// Task 31
var now = new Date();
console.log(now);

// Task 32
var yr = now.getFullYear();
var mo = now.getMonth();
var dy = now.getDay();
var hr = now.getHours();
var mn = now.getMinutes();
console.log(yr, mo, dy, hr, mn);

// Task 33
var eventDt = new Date("December 25, 2026");
var diffMs = eventDt - now;
console.log(diffMs);

// Task 34
var editDt = new Date();
editDt.setFullYear(2027);
editDt.setMonth(0);
editDt.setDate(10);
console.log(editDt);

// Mini-Assignment C
var m = parseInt(prompt("Month (1-12):")) - 1;
var d = parseInt(prompt("Day (1-31):"));
var reminder = new Date();
reminder.setFullYear(new Date().getFullYear());
reminder.setMonth(m);
reminder.setDate(d);
var mm = ("0" + (reminder.getMonth() + 1)).slice(-2);
var dd = ("0" + reminder.getDate()).slice(-2);
console.log("Event Date: " + reminder.getFullYear() + "-" + mm + "-" + dd);

// Task 35
function greetStudent() {
  alert("Welcome!");
}
greetStudent();

// Task 36
function calculateArea(width, height) {
  console.log(width * height);
}
calculateArea(6, 4);

// Task 37
function applyDiscount(price, discountPercent) {
  return price - (price * discountPercent) / 100;
}
var finalPrice = applyDiscount(500, 20);
console.log(finalPrice);

// Task 38
var outsideMsg = "global";
function testScope() {
  var insideMsg = "local";
  console.log(outsideMsg, insideMsg);
}
testScope();
// console.log(insideMsg); // bahar error aata hai

// Task 39
var dayCode = 2;
switch (dayCode) {
  case 1:
    console.log("Mon");
    break;
  case 2:
    console.log("Tue");
    break;
  case 3:
    console.log("Wed");
    break;
}

// Task 40
var gr = prompt("Grade (A, B, C):").toUpperCase();
switch (gr) {
  case "A":
    alert("Top");
    break;
  case "B":
    alert("Good");
    break;
  case "C":
    alert("Okay");
    break;
  default:
    alert("Invalid");
}

// Mini-Assignment D
function sumMarks(x, y, z) {
  return x + y + z;
}
function getPercent(obtained, total) {
  return (obtained / total) * 100;
}
function remarkByGrade(pct) {
  var g = pct >= 80 ? "A" : pct >= 60 ? "B" : "C";
  switch (g) {
    case "A":
      return "A - Great";
    case "B":
      return "B - Nice";
    default:
      return "C - Needs work";
  }
}
var s1 = parseFloat(prompt("Sub 1:"));
var s2 = parseFloat(prompt("Sub 2:"));
var s3 = parseFloat(prompt("Sub 3:"));
var tot = sumMarks(s1, s2, s3);
var pct = getPercent(tot, 300);
alert(pct.toFixed(2) + "% -> " + remarkByGrade(pct));