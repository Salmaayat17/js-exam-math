// let price = 1200;
// let totaldiscount = price*.10;
// let totalprice = price-totaldiscount;
// console.log(totalprice);



let totalcost = 1200;
let discount =  10;  
let finalcost ;

if (totalcost>1000){
    discount = totalcost * 10/100;
    finalcost= totalcost- discount;
}

console.log(finalcost);