var clearAll = document.querySelector("#clearAll");
var showForm = document.getElementById("showForm");
var formsection = document.getElementById("formsection");
var productForm = document.getElementById("productForm");
var productName = document.getElementById("productName");
var productprice = document.getElementById("productprice");
var productcategory = document.getElementById("productcategory");
var productDescription = document.getElementById("productDescription");
var creat = document.getElementById("creat");
var cancelEdit = document.getElementById("cancelEdit");
var productCount = document.getElementById("productCount");
var productsList = document.getElementById("productsList");

var products = JSON.parse(localStorage.getItem("products")) || [];

var editingIndex = null;

function saveproducts() {
  localStorage.setItem("products", JSON.stringify(products));
}

function resetForm() {
  productForm.reset();

  creat.textContent = "Add Product";

  cancelEdit.hidden = true;

  formsection.hidden = true;

  editingIndex = null;
}

function renderProducts() {
  productCount.textContent = products.length + " products";

  productsList.innerHTML = "";

  products.forEach(function (product, index) {
    var card = document.createElement("article");
    card.className = "product-card";

    var body = document.createElement("div");
    body.className = "product-body";

    if (product.category) {
      var category = document.createElement("span");

      category.className = "product-category";

      category.textContent = product.category;

      body.appendChild(category);
    }

    var name = document.createElement("h3");

    name.textContent = product.name;

    body.appendChild(name);

    var description = document.createElement("p");

    description.className = "product-description";

    description.textContent = product.description;

    body.appendChild(description);

    var footer = document.createElement("div");

    footer.className = "product-footer";

    var price = document.createElement("h3");

    price.className = "product-price";

    price.textContent = product.price + " EGP";

    footer.appendChild(price);

    var actions = document.createElement("div");

    actions.className = "card-actions";

    var editBtn = document.createElement("button");

    editBtn.className = "btn_edit";

    editBtn.type = "button";

    editBtn.textContent = "Edit";

    actions.appendChild(editBtn);

    var deleteBtn = document.createElement("button");

    deleteBtn.className = "btn_delete";

    deleteBtn.type = "button";

    deleteBtn.textContent = "Delete";

    actions.appendChild(deleteBtn);

    footer.appendChild(actions);

    body.appendChild(footer);

    card.appendChild(body);

    editBtn.addEventListener("click", function () {
      productName.value = product.name;

      productprice.value = product.price;

      productcategory.value = product.category;

      productDescription.value = product.description;

      editingIndex = index;

      creat.textContent = "Save Changes";

      cancelEdit.hidden = false;

      formsection.hidden = false;
    });

    deleteBtn.addEventListener("click", function () {
      products.splice(index, 1);

      saveproducts();

      renderProducts();
    });

    productsList.appendChild(card);
  });
}

productForm.addEventListener("submit", function (e) {
  e.preventDefault();

  var name = productName.value.trim();

  var price = productprice.value;

  var category = productcategory.value.trim();

  var description = productDescription.value.trim();

  var product = {
    name: name,

    price: price,

    category: category,

    description: description,
  };

  products.push(product);

  saveproducts();

  resetForm();

  renderProducts();
});

showForm.addEventListener("click", function () {
  formsection.hidden = false;
});

cancelEdit.addEventListener("click", function () {
  resetForm();
});

clearAll.addEventListener("click", function () {
  products = [];

  resetForm();

  saveproducts();

  renderProducts();
});

renderProducts();
