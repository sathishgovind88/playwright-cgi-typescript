"use strict";
function getDiscount(priceProduct, percent, offer) {
    let value = 0;
    if (percent > 0 && percent < 100) {
        value = (percent / priceProduct) * 100;
    }
    return value;
}
console.log(getDiscount(1000, 5, "product"));
