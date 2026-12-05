const PRODUCTS = [
{ id: 1,
    name: "Smart Television",
    category: "Television",
    price: 4500,
    hue: 210, 
    featured: true,
    description: "A mordern television for home entertainment.",
 image: "image/Smart Television.png"
},
{
    id: 2,
    name:"LED Television",
    category:"Television",
    price: 3200,
    hue:"200",
    featured:"true",
    description:"A television with a clear display.",
    image:"image/LED Television.png"
},
{ id: 3,
  name: "Refrigerator",
   category: "Refrigerator", 
   price: 5800,
  hue: 190,
 featured: true,
  description: "A spaious refrigerator for food storage.",
  image: "image/Refrigerator.webp"
  
},
{ id: 4,
    name: "Double Door Fridge", 
    category: "Refrigerator",
     price: 6500,
    hue: 180,
    featured: false,
    description: "A double-door refrigerator for the home.",
    image: "image/Double Door Fridge.png"
},
{ id: 5,
     name: "Sound Bar", 
     category: "Audio", 
     price: 1500,
      hue: 220,
       featured: true,
  description:"A sound system for your entertainment setup.",
  image: "image/Sound bar.webp"
},
{
id: 6,
name:" Wireless Speaker",
category:"Audio",
price: 850, 
hue: 240,
featured:false,
description:"A speaker for everyday listerning.",
image: "image/Wireless Speaker.png"
},
{
    id: 7,
    name:"Washing Machine",
    category:"Appliances",
    price: 3900,
    hue: 220,
    featured: false,
    description:"A washing machine for household laundary.",
    image: "image/Washing machine.png"
   
},
{
    id: 8,
    name: "Air conditioner",
    category:"Appliances",
    price: 2800,
    hue: 195 ,
    featured: false,
    description:"An Air conditioner for indoor comfort.",
    image: "image/Air Conditioner.png"
}
];
const CATEGORIES = [...new Set(PRODUCTS.map(p => p.category))];

function formatPrice(n) {
    const amount = Number(n);

    if(!Number.isFinite(amount)){
        console.log("Invalid product price:", n);
        return "Price unavailable";
    }
return "$" + amount.toFixed(2);
}

function productMedia(p) {
if (p.image) {
return `<img src="${p.image}" alt="${p.name}" loading="lazy">`;
}
return `<div class="placeholder" style="--h:${p.hue}>${p.name.charAt(0)}</div>`;
}

function productCard(p) {
return `
<article class="card">
<div class="card-media">${productMedia(p)}</div>
<div class="card-body">
<p class="card-cat">${p.category}</p>
<h3 class="card-title">${p.name}</h3>
<p class="card-desc">${p.description}</p>
<div class="card-foot">
<span class="price">${formatPrice(p.price)}</span>
<button class="btn btn-small" data-add="${p.id}">Add to
cart</button>
</div>
</div>
</article>`;
}