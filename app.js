const form = document.getElementById("productForm");
const itemInput = document.getElementById("productName");
const itemPriceInput = document.getElementById("productPrice");
const itemQuantityInput = document.getElementById("productQuantity");
const productsList = document.getElementById("productsList");
const totalItems = document.getElementById("totalItems");
const totalValue = document.getElementById("totalValue");

let products = [];

const addItemButton = document.getElementById("addProductBtn"); // обработчик события по клику добавляем товар

function addProduct(event) {
  event.preventDefault();

  const item = {
    name: itemInput.value.trim(), // с помощью метода trim() убираем пробелы если они есть
    price: parseFloat(itemPriceInput.value), // преобразовываем строку в число
    quantity: parseInt(itemQuantityInput.value), // преобразовываем строку в число
  };

  if (
    item.name === "" ||
    isNaN(item.price) ||
    item.price <= 0 ||
    isNaN(item.quantity) ||
    item.quantity <= 0
  ) {
    alert("заполните правильно данные формы");
    return;
  }
  console.log(products);
  addItemToArray(item);
  saveProducts();
  addItemToTable();
  form.reset();
}

function addItemToArray(item) {
  products.push(item);
}

addItemButton.addEventListener("click", addProduct);

// функция добавления товара в таблицу
function addItemToTable() {
  // очищаем все строки таблицы
  productsList.textContent = "";

  const allTotalItems = products.reduce((item, product) => item + product.quantity,0);
  const finalPrice = products.reduce((item, product) => item + (product.price * product.quantity),0);
  totalItems.textContent = allTotalItems;
  totalValue.textContent = finalPrice;

  // т.к. у нас массив товаров, мы будем использовать метод forEach для добавления данных из массива объектов
  // element это каждый объект массива со своим index
  products.forEach((element, index) => {
    const total = element.price * element.quantity;
    const tableRow = document.createElement("tr");
    tableRow.innerHTML = `
      <td>${element.name}</td>
      <td>${element.price}</td>
      <td>${element.quantity}</td>
      <td>${total}</td>
      <td></td>
    `;

    const deleteButton = document.createElement("button");
    deleteButton.classList.add("delete-btn");
    deleteButton.textContent = "Удалить";

    deleteButton.addEventListener("click", () => deleteItem(index));

    tableRow.lastElementChild.appendChild(deleteButton);
    productsList.appendChild(tableRow);
  });

  // функция удаления товара из массива
  // т.к. каждый объект в массиве имеет свой индекс, мы используем метод splice для удаления товара из массива
  // и заново выводим все на экран
  function deleteItem(index) {
    products.splice(index, 1);
    saveProducts();
    addItemToTable();
  }
}

function saveProducts() {
  localStorage.setItem("products", JSON.stringify(products));
}

if (localStorage.getItem("products")) {
  products = JSON.parse(localStorage.getItem("products"))
}


document.addEventListener('DOMContentLoaded', () => {
  const savedData = localStorage.getItem('products');
  if (savedData) {
    const myObject = JSON.parse(savedData);
    addItemToTable(myObject); 
  }
});