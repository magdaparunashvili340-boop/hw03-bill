
// bill.js - split the bill between friends
const billText = "87";
const friends = 4;
const wallet = 25;

const bill = Number(billText);
const leftover = bill % friends;

// work out each share here
const share = (bill - leftover) / friends;

// check if the number of friends is even or odd
const isEven = friends % 2 === 0;

// check if wallet has enough money and bill is greater than zero
const canPay = wallet >= share && bill > 0;

// convert invalid text into a number
const invalidNumber = Number("ten");

// print results
console.log("Total bill:", bill);
console.log("Friends:", friends);
console.log("Each friend pays:", share);
console.log("Leftover:", leftover);
console.log("Is the number of friends even?", isEven);
console.log("Can wallet pay?", canPay);
console.log('Number("ten"):', invalidNumber);

// Number("ten") returns NaN because "ten" is not a valid number.
