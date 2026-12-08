// Product Card Fetcher
// BridgeLabz ASSIGNMENT-06 — Question 6
// Run with Node.js unless the exercise explicitly targets a browser.
"use strict";

async function fetchProducts(){try{const response=await fetch("https://fakestoreapi.com/products?limit=5");if(!response.ok)throw new Error(`HTTP ${response.status}`);const products=await response.json();console.table(products.map(({title,price})=>({title,price})));}catch(error){console.error("Product request failed:",error.message);}}fetchProducts();
