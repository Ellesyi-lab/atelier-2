const itemForm = document.querySelector(".item-form");

const itemInput = document.querySelector("#item-input");

const itemCount = document.querySelector(".item-count");

const shoppingList = document.querySelector(".shopping-list");

const clearButton = document.querySelector(".clear-button");

itemForm.addEventListener("submit", (event) => {
    event.preventDefault()
    console.log(itemInput.value);
    if (itemInput.value === "") {
        return
    }else{
const item = document.createElement ("li");
item.textContent = itemInput.value;
console.log(item);
shoppingList.appendChild(item);
    }
}) 



const picture =document.querySelector("img");
console.log(picture);


 
recipeTitle.style.color = "purple"

// en CSS le changement de couleur s'écrit 
// background-color : "pruple"

