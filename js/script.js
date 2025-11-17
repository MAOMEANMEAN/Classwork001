"use strict"

import { getData } from "../store/get-data.js";
import { cardProductComponent } from "../components/card-product.js";
// calling function
const productData = await getData("products");
console.log(productData);

// render product
let container = document.getElementById("card-container");
productData.map(product => {
    container.innerHTML += cardProductComponent(product);
});
