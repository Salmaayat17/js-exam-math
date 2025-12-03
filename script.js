// let coffee = 120;
// let cost = coffee*3;
// let totaltax = coffee*.18;
// let totalcost = cost+totaltax;
// console.log(totalcost);

let coffeePrice = 120;
let quantity = 3;
let finalBill;

if (quantity > 0) {
    let total = coffeePrice * quantity;
    let tax = total * 0.18;
    finalBill = total + tax;
    console.log(finalBill);
} else {
    console.log("Total bill");
}
