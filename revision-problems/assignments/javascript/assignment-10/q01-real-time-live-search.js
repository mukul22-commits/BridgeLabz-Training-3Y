// Real-Time Live Search
// BridgeLabz ASSIGNMENT-10 — Question 1
// Run with Node.js unless the exercise explicitly targets a browser.
"use strict";

$("#search").on("input",function(){const term=$(this).val();$("#loading").prop("hidden",false);$.getJSON("http://localhost:3001/products",{q:term}).done(products=>{const rows=products.map(p=>`<article><img src="${p.image}" alt=""><h3>${$("<div>").text(p.name).html()}</h3><p>$${p.price}</p></article>`).join("");$("#results").html(rows||"<p>No products found</p>");}).fail(()=>$("#results").text("Could not load products. Start JSON Server on port 3001.")).always(()=>$("#loading").prop("hidden",true));});
