var siteName = "ElectroShop";
var price = 1000;
var discount = 150;


console.log("Welcome to " + siteName);


var finalPrice = price - discount;


if (finalPrice < 900) {
console.log("Excellent Offer");
} else {
console.log("Normal Price");
}


console.log(typeof finalPrice);


var test = "abc" - 5;
console.log(test); // NaN


var cart = 0;
cart++;
console.log(cart);