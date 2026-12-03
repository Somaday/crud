// 1- تحديد عناصر HTML

var clearAll = document.querySelector("#clearAll");
var showForm = document.getElementById("showForm");
var f_div = document.getElementById("f_div");

var productForm = document.getElementById("productForm");
var productName = document.getElementById("productName");
var productprice = document.getElementById("productprice");
var productcategory = document.getElementById("productcategory");
var productDescription = document.getElementById("productDescription");

var creat = document.getElementById("creat");
var cancelEdit = document.getElementById("cancelEdit");

var productCount = document.getElementById("productCount");
var productsList = document.getElementById("productsList");

// 2- جلب البيانات من LocalStorage

var products = JSON.parse(localStorage.getItem("products")) || [];

// متغير لمعرفة المنتج الذي نعدله
var editingIndex = null;

// 3- وظيفة حفظ المنتجات

function saveproducts() {
  localStorage.setItem("products", JSON.stringify(products));
}

// 4- وظيفة تفريغ الفورم

function resetForm() {
  productForm.reset();

  creat.textContent = "Add Product";

  cancelEdit.hidden = true;

  f_div.hidden = true;

  editingIndex = null;
}

// 5- وظيفة عرض المنتجات

function renderProducts() {
  productCount.textContent = products.length + " products";

  productsList.innerHTML = "";

  products.forEach(function (product, index) {
    // إنشاء الكارد
    var card = document.createElement("article");
    card.className = "product-card";

    // جسم الكارد

    var body = document.createElement("div");
    body.className = "product-body";

    // تصنيف المنتج

    if (product.category) {
      var category = document.createElement("span");

      category.className = "product-category";

      category.textContent = product.category;

      body.appendChild(category);
    }

    // اسم المنتج

    var name = document.createElement("h3");

    name.textContent = product.name;

    body.appendChild(name);

    // وصف المنتج

    var description = document.createElement("p");

    description.className = "product-description";

    description.textContent = product.description;

    body.appendChild(description);

    // الجزء السفلي

    var footer = document.createElement("div");

    footer.className = "product-footer";

    // سعر المنتج

    var price = document.createElement("h3");

    price.className = "product-price";

    price.textContent = product.price + " EGP";

    footer.appendChild(price);

    // أزرار التعديل والحذف

    var actions = document.createElement("div");

    actions.className = "card-actions";

    // زر التعديل

    var editBtn = document.createElement("button");

    editBtn.className = "btn_edit";

    editBtn.type = "button";

    editBtn.textContent = "Edit";

    actions.appendChild(editBtn);

    // زر الحذف

    var deleteBtn = document.createElement("button");

    deleteBtn.className = "btn_delete";

    deleteBtn.type = "button";

    deleteBtn.textContent = "Delete";

    actions.appendChild(deleteBtn);

    footer.appendChild(actions);

    body.appendChild(footer);

    card.appendChild(body);

    // وظيفة التعديل

    editBtn.addEventListener("click", function () {
      productName.value = product.name;

      productprice.value = product.price;

      productcategory.value = product.category;

      productDescription.value = product.description;

      editingIndex = index;

      creat.textContent = "Save Changes";

      cancelEdit.hidden = false;

      f_div.hidden = false;
    });

    // وظيفة الحذف

    deleteBtn.addEventListener("click", function () {
      products.splice(index, 1);

      // لو بنعدل نفس المنتج اللي اتحذف
      if (editingIndex === index) {
        resetForm();
      }

      // لو حذفنا منتج قبل المنتج اللي بنعدله
      else if (editingIndex !== null && index < editingIndex) {
        editingIndex--;
      }

      saveproducts();

      renderProducts();
    });

    productsList.appendChild(card);
  });
}

// 6- إضافة منتج جديد أو تعديل منتج

productForm.addEventListener("submit", function (e) {
  e.preventDefault();

  var name = productName.value.trim();

  var price = productprice.value;

  var category = productcategory.value.trim();

  var description = productDescription.value.trim();

  // إنشاء object للمنتج

  var product = {
    name: name,

    price: price,

    category: category,

    description: description,
  };

  // لو في وضع التعديل

  if (editingIndex !== null) {
    products[editingIndex] = product;
  }

  // لو في وضع الإضافة
  else {
    products.push(product);
  }

  saveproducts();

  resetForm();

  renderProducts();
});

// 7- إظهار الفورم

showForm.addEventListener("click", function () {
  f_div.hidden = false;
});

// 8- إلغاء التعديل

cancelEdit.addEventListener("click", function () {
  resetForm();
});

// 9- حذف كل المنتجات

clearAll.addEventListener("click", function () {
  products = [];

  resetForm();

  saveproducts();

  renderProducts();
});

// 10- عرض المنتجات عند فتح الموقع

renderProducts();
