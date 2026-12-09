const itemForm = document.querySelector(".item-form");

const itemInput = document.querySelector("#item-input");

const itemCount = document.querySelector(".item-count");

const shoppingList = document.querySelector(".shopping-list");

const clearButton = document.querySelector(".clear-button");

itemForm.addEventListener("submit", (event) => {
    event.preventDefault()
    if (itemInput.value === "") {
        return;
    } else {
        const item = document.createElement("li");
        item.textContent = itemInput.value;

        shoppingList.appendChild(item);
        itemInput.value = "";
        updateCount();
    }
})

const updateCount = () => {
    const nbArticles = shoppingList.querySelectorAll("li").length;
    itemCount.textContent = nbArticles <= 1 ? nbArticles + " article" : nbArticles + " articles";
}





