// ===================================
// 1- تحديد عناصر HTML
// ===================================

var clearAll = document.querySelector("#clearAll");
var showForm = document.getElementById("showForm");
var f_div = document.getElementById("f_div");

var productForm = document.getElementById("productForm");
var productName = document.getElementById("productName");
var productprice = document.getElementById("productprice");
var productcategory = document.getElementById("productcategory");
var productDescription = document.getElementById("productDescription");
var productImg = document.getElementById("productImg");

var creat = document.getElementById("creat");
var cancelEdit = document.getElementById("cancelEdit");

var productCount = document.getElementById("productCount");
var productsList = document.getElementById("productsList");

// ===================================
// 2- جلب البيانات من LocalStorage
// ===================================

// لو مفيش بيانات اعمل Array فاضية
var products = JSON.parse(localStorage.getItem("products")) || [];

// -1 معناها إننا مش في وضع التعديل
var editingIndex = -1;

// ===================================
// 3- وظيفة حفظ المنتجات
// ===================================

function saveproducts() {
  localStorage.setItem("products", JSON.stringify(products));
}

// ===================================
// 4- وظيفة تفريغ الفورم
// ===================================

function resetForm() {
  // فضي كل الحقول
  productForm.reset();

  // ارجع وضع الإضافة
  editingIndex = -1;

  // رجع اسم الزر زي الأول
  creat.textContent = "Add Product";

  // اخفي زر إلغاء التعديل
  cancelEdit.hidden = true;

  // اخفي الفورم
  f_div.hidden = true;
}

// ===================================
// 5- وظيفة عرض المنتجات
// ===================================

function renderProducts() {
  productCount.textContent = products.length + " products";

  // امسح المنتجات القديمة قبل ما نعرض الجديدة
  productsList.innerHTML = "";

  products.forEach(function (proudct, index) {
    // إنشاء الكارد
    var card = document.createElement("article");
    card.className = "product-card";

    // ===== صورة المنتج =====

    var imageContainer = document.createElement("div");
    imageContainer.className = "product-image";

    if (proudct.image) {
      var img = document.createElement("img");
      img.src = proudct.image;
      imageContainer.appendChild(img);
    } else {
      imageContainer.textContent = "No image";
    }

    card.appendChild(imageContainer);

    // ===== جسم الكارد =====

    var body = document.createElement("div");
    body.className = "product-body";

    // ===== تصنيف المنتج =====

    if (proudct.category) {
      var category = document.createElement("span");
      category.className = "product-category";
      category.textContent = proudct.category;
      body.appendChild(category);
    }

    // ===== اسم المنتج =====

    var name = document.createElement("h3");
    name.textContent = proudct.name;
    body.appendChild(name);

    // ===== وصف المنتج =====

    var description = document.createElement("p");
    description.className = "product-description";
    description.textContent = proudct.description;
    body.appendChild(description);

    // ===== الجزء السفلي =====

    var footer = document.createElement("div");
    footer.className = "product-footer";

    // سعر المنتج
    var price = document.createElement("h3");
    price.className = "product-price";
    price.textContent = proudct.price + " EGP";
    footer.appendChild(price);

    // أزرار التعديل والحذف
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

    // ===== وظيفة التعديل =====

    editBtn.addEventListener("click", function () {
      // رجع بيانات المنتج للفورم
      productName.value = proudct.name;
      productprice.value = proudct.price;
      productcategory.value = proudct.category;
      productDescription.value = proudct.description;

      // احفظ رقم المنتج اللي بنعدله
      editingIndex = index;

      // غير اسم الزر
      creat.textContent = "Save Changes";

      // اظهر زر إلغاء التعديل
      cancelEdit.hidden = false;

      // اظهر الفورم وانزل له
      f_div.hidden = false;
      f_div.scrollIntoView({ behavior: "smooth" });
    });

    // ===== وظيفة الحذف =====

    deleteBtn.addEventListener("click", function () {
      // لو كنت بتعدل المنتج ده نفسه، اقفل وضع التعديل
      if (editingIndex === index) {
        resetForm();
      }

      products.splice(index, 1);

      saveproducts();
      renderProducts();
    });

    // ضيف الكارد للصفحة
    productsList.appendChild(card);
  });
}

// ===================================
// 6- إضافة منتج جديد أو تعديل منتج
// ===================================

productForm.addEventListener("submit", function (e) {
  // امنع الـ Reload
  e.preventDefault();

  var name = productName.value.trim();
  var price = productprice.value;
  var category = productcategory.value.trim();
  var description = productDescription.value.trim();
  var imageFile = productImg.files[0];

  // ===== وظيفة حفظ المنتج =====

  function saveProduct(image) {
    var product = {
      name: name,
      price: price,
      category: category,
      description: description,

      // لو مفيش صورة جديدة وإنت بتعدل، خلي الصورة القديمة
      image: image || (editingIndex >= 0 ? products[editingIndex].image : ""),
    };

    if (editingIndex >= 0) {
      // استبدل المنتج القديم بالجديد
      products[editingIndex] = product;
    } else {
      // ضيف منتج جديد
      products.push(product);
    }

    saveproducts();

    // فضي الفورم واقفله
    resetForm();

    renderProducts();
  }

  // ===== التعامل مع الصورة =====

  if (imageFile) {
    var reader = new FileReader();

    reader.onload = function () {
      saveProduct(reader.result);
    };

    // حوّل الصورة لـ Base64
    reader.readAsDataURL(imageFile);
  } else {
    // مفيش صورة جديدة
    saveProduct("");
  }
});

// ===================================
// 7- إظهار الفورم
// ===================================

showForm.addEventListener("click", function () {
  f_div.hidden = false;
  productName.focus();
});

// ===================================
// 8- إلغاء التعديل
// ===================================

cancelEdit.addEventListener("click", function () {
  resetForm();
});

// ===================================
// 9- حذف كل المنتجات
// ===================================

clearAll.addEventListener("click", function () {
  products = [];

  resetForm();
  saveproducts();
  renderProducts();
});

// ===================================
// 10- عرض المنتجات عند فتح الموقع
// ===================================

renderProducts();
