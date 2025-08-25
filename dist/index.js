"use strict";
// En liten "kvitto"-generator
function calcTotal(price, taxRate) {
    return price + price * taxRate;
}
function applyDiscount(subtotal, code) {
    if (!code)
        return 0;
    // if (code === "STUDENT") return Math.round(subtotal * 0.1);
    // if (code === "VIP") return 50;
    switch (code) {
        case "STUDENT":
            return Math.round(subtotal * 0.1);
        case "VIP":
            return 50;
        default:
            const neverCheck = code;
            return neverCheck;
    }
    // return 0;
}
function addTip(total, percentage) {
    return total * percentage;
}
function printReceipt(
// customer: string,
customer, price, taxRate, 
//  discountCode?: DiscountCode,
tipPercentage) {
    const { firstName, discountCode } = customer;
    const subtotal = calcTotal(price, taxRate);
    const tip = addTip(subtotal, tipPercentage);
    const discount = applyDiscount(subtotal, discountCode);
    const total = subtotal - discount;
    console.log("dricks", tip);
    console.log("rabatt", discount);
    console.log("Tack " +
        firstName.toUpperCase() +
        "! Att betala: " +
        total.toFixed(2) +
        " kr");
}
const customer = {
    firstName: "alex",
    discountCode: "VIP",
};
// OBS: Medvetet "slarv": pris som sträng i stället för number.
printReceipt(customer, 199, 0.25, 0.1);
