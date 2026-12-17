// bill.js - split the bill between friends

const billText = "87";
const friends = 4;
const wallet = 25;

const bill = Number(billText);
const leftover = bill % friends;
const share = (bill - leftover) / friends;
// work out each share here
const isEven = friends % 2 === 0;
const isOdd = friends % 2 === 1;

const canPay = wallet >= share && bill > 0;

console.log("ანგარიში:", bill);
console.log("მეგობრების რაოდენობა:", friends);
console.log("თითოეულის წილი:", share);
console.log("ნაშთი:", leftover);
console.log("რაოდენობა ლუწია:", isEven);
console.log("რაოდენობა კენტია:", isOdd);
console.log("საკმარისი თანხაა:", canPay);

// NaN not a number
console.log(Number("ten"));