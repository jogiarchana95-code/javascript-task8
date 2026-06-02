const container =
document.querySelector(".container");

const stats =
document.querySelector(".stats");

const finalBox =
document.querySelector(".final");


fetch("https://fakestoreapi.com/products")

.then(function(response){

return response.json();

})

.then(function(products){

stats.textContent =
"Total Products: " +
products.length;


products.forEach(function(product){


const card =
document.createElement("div");

card.setAttribute("class","card");


// IMAGE

const img =
document.createElement("img");

img.setAttribute(
"src",
product.image
);

card.append(img);


// TITLE

const title =
document.createElement("h2");

let shortTitle =
product.title.length > 30
? product.title.slice(0,30)+"..."
: product.title;

title.textContent =
shortTitle;

card.append(title);


// PRICE

const price =
document.createElement("p");

price.textContent =
"Price: $" +
product.price;

card.append(price);


// CATEGORY

const category =
document.createElement("p");

category.textContent =
"Category: " +
product.category;

card.append(category);


// DESCRIPTION

const desc =
document.createElement("p");

let shortDesc =
product.description.length > 50
? product.description.slice(0,50)+"..."
: product.description;

desc.textContent =
shortDesc;

card.append(desc);


// PRODUCT TAG

const tag =
document.createElement("p");

tag.setAttribute(
"class",
"tag"
);

tag.textContent =
product.price > 100
? "Expensive Product"
: "Budget Product";

card.append(tag);


// SHOW PRICE BUTTON

const priceBtn =
document.createElement("button");

priceBtn.textContent =
"Show Price";

priceBtn.addEventListener(
"click",
function(){

alert(product.price);

});

card.append(priceBtn);


// SHOW CATEGORY BUTTON

const categoryBtn =
document.createElement("button");

categoryBtn.textContent =
"Show Category";

categoryBtn.addEventListener(
"click",
function(){

alert(product.category);

});

card.append(categoryBtn);


// VIEW DETAILS BUTTON

const detailsBtn =
document.createElement("button");

detailsBtn.textContent =
"View Details";

detailsBtn.addEventListener(
"click",
function(){

alert(
"Title: " +
product.title +
"\nPrice: $" +
product.price +
"\nCategory: " +
product.category
);

});

card.append(detailsBtn);


container.append(card);

});

})

.catch(function(){

const error =
document.createElement("div");

error.textContent =
"Something Went Wrong";

error.style.backgroundColor =
"red";

error.style.color =
"white";

error.style.textAlign =
"center";

container.append(error);

})

.finally(function(){

finalBox.textContent =
"API Request Completed Successfully";

});