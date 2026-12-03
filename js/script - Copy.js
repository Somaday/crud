// ===== العناصر =====
var formPanel = document.getElementById("formPanel");
var formTitle = document.getElementById("formTitle");
var nameInput = document.getElementById("nameInput");
var priceInput = document.getElementById("priceInput");
var emojiInput = document.getElementById("emojiInput");
var imageInput = document.getElementById("imageInput");
var imagePreview = document.getElementById("imagePreview");
var saveBtn = document.getElementById("saveBtn");
var detailsInput = document.getElementById("detailsInput");
var cardsArea = document.getElementById("cardsArea");
var searchPanel = document.getElementById("searchPanel");
var searchInput = document.getElementById("searchInput");
var detailsModal = document.getElementById("detailsModal");
var modalImage = document.getElementById("modalImage");
var modalName = document.getElementById("modalName");
var modalPrice = document.getElementById("modalPrice");
var modalDetails = document.getElementById("modalDetails");

// ===== البيانات (من localStorage لو موجودة) =====
var recipes = JSON.parse(localStorage.getItem("recipes")) || [];
var editIndex = -1; // -1 يعني إضافة جديدة
var searchQuery = "";
var selectedImage = "";

// ===== حفظ البيانات =====
function saveData() {
  localStorage.setItem("recipes", JSON.stringify(recipes));
}

function getVisibleRecipes() {
  var query = searchQuery.trim().toLowerCase();
  if (query === "") return recipes.map(function (r, i) { return { recipe: r, index: i }; });

  var list = [];
  for (var i = 0; i < recipes.length; i++) {
    var r = recipes[i];
    var haystack = (r.name + " " + r.details).toLowerCase();
    if (haystack.indexOf(query) !== -1) {
      list.push({ recipe: r, index: i });
    }
  }
  return list;
}

function recipeImageHtml(recipe) {
  if (recipe.image) {
    return "<img src='" + recipe.image.replace(/'/g, "") + "' alt=''>";
  }
  return "<span class='emoji'>" + recipe.emoji + "</span>";
}

// ===== عرض الكروت (Read) =====
function showRecipes() {
  cardsArea.innerHTML = "";
  var visible = getVisibleRecipes();

  if (recipes.length === 0) {
    cardsArea.innerHTML = "<p class='empty'>لا توجد وصفات بعد، اضغط على ➕ لإضافة أول وصفة 🍳</p>";
    return;
  }

  if (visible.length === 0) {
    cardsArea.innerHTML = "<p class='empty'>لا توجد وصفات مطابقة للبحث 🔍</p>";
    return;
  }

  for (var i = 0; i < visible.length; i++) {
    var item = visible[i];
    var r = item.recipe;
    var index = item.index;
    var card = document.createElement("div");
    card.className = "card";

    card.innerHTML =
      "<button class='card-image' type='button'></button>" +
      "<h3></h3>" +
      "<div class='price'>" +
      r.price +
      " جنيه</div>" +
      "<div class='card-buttons'>" +
      "<button class='edit-btn' type='button'>تعديل</button>" +
      "<button class='delete-btn' type='button'>حذف</button>" +
      "</div>";

    card.querySelector(".card-image").innerHTML = recipeImageHtml(r);
    card.querySelector("h3").textContent = r.name;

    card.querySelector(".card-image").onclick = (function (idx) {
      return function () {
        openDetails(idx);
      };
    })(index);

    card.querySelector(".edit-btn").onclick = (function (idx) {
      return function () {
        editRecipe(idx);
      };
    })(index);

    card.querySelector(".delete-btn").onclick = (function (idx) {
      return function () {
        deleteRecipe(idx);
      };
    })(index);

    cardsArea.appendChild(card);
  }
}

function openDetails(index) {
  var r = recipes[index];
  modalImage.innerHTML = recipeImageHtml(r);
  modalName.textContent = r.name;
  modalPrice.textContent = r.price + " جنيه";
  modalDetails.textContent = r.details || "لا توجد تفاصيل لهذه الوصفة.";
  detailsModal.classList.add("open");
}

function closeDetails() {
  detailsModal.classList.remove("open");
}

// ===== فتح وقفل القائمة المنسدلة =====
function openForm() {
  searchPanel.classList.remove("open");
  formPanel.classList.add("open");
}

function closeForm() {
  formPanel.classList.remove("open");
  clearForm();
}

function clearForm() {
  nameInput.value = "";
  priceInput.value = "";
  detailsInput.value = "";
  imageInput.value = "";
  imagePreview.src = "";
  imagePreview.hidden = true;
  selectedImage = "";
  emojiInput.value = "🍕";
  editIndex = -1;
  formTitle.textContent = "إضافة وصفة جديدة";
}

function toggleSearch() {
  closeForm();
  searchPanel.classList.toggle("open");
  if (searchPanel.classList.contains("open")) {
    searchInput.focus();
  }
}

// ===== إضافة أو تعديل (Create / Update) =====
function saveRecipe() {
  var name = nameInput.value.trim();
  var price = priceInput.value;
  var details = detailsInput.value.trim();

  if (name === "" || price === "") {
    alert("من فضلك أدخل اسم الوصفة والسعر");
    return;
  }

  var recipe = {
    name: name,
    price: price,
    details: details,
    emoji: emojiInput.value,
    image: selectedImage || (editIndex === -1 ? "" : recipes[editIndex].image || ""),
  };

  var previousRecipe = editIndex === -1 ? null : recipes[editIndex];
  if (editIndex === -1) {
    recipes.push(recipe); // إضافة
  } else {
    recipes[editIndex] = recipe; // تعديل
  }

  try {
    saveData();
  } catch (error) {
    if (editIndex === -1) {
      recipes.pop();
    } else {
      recipes[editIndex] = previousRecipe;
    }
    alert("تعذر حفظ الوصفة محليًا. قد تكون مساحة التخزين ممتلئة.");
    return;
  }

  showRecipes();
  closeForm();
}

// ===== تعديل =====
function editRecipe(index) {
  var r = recipes[index];
  nameInput.value = r.name;
  priceInput.value = r.price;
  detailsInput.value = r.details;
  imageInput.value = "";
  selectedImage = "";
  imagePreview.src = r.image || "";
  imagePreview.hidden = !r.image;
  emojiInput.value = r.emoji;
  editIndex = index;
  formTitle.textContent = "تعديل الوصفة";
  openForm();
}

// ===== حذف (Delete) =====
function deleteRecipe(index) {
  if (confirm("هل تريد حذف هذه الوصفة؟")) {
    recipes.splice(index, 1);
    saveData();
    showRecipes();
  }
}

// ===== الأزرار =====
document.getElementById("saveBtn").onclick = saveRecipe;
document.getElementById("cancelBtn").onclick = closeForm;
document.getElementById("closeModalBtn").onclick = closeDetails;

imageInput.onchange = function () {
  var file = imageInput.files[0];
  if (!file) return;

  if (!file.type || file.type.indexOf("image/") !== 0) {
    alert("يرجى اختيار ملف صورة صالح");
    imageInput.value = "";
    return;
  }

  saveBtn.disabled = true;
  var reader = new FileReader();
  reader.onerror = function () {
    saveBtn.disabled = false;
    alert("تعذرت قراءة الصورة");
  };
  reader.onload = function () {
    var image = new Image();
    image.onerror = function () {
      saveBtn.disabled = false;
      alert("تعذر فتح الصورة المختارة");
    };
    image.onload = function () {
      try {
        var maxDimension = 1200;
        var scale = Math.min(1, maxDimension / Math.max(image.width, image.height));
        var canvas = document.createElement("canvas");
        canvas.width = Math.max(1, Math.round(image.width * scale));
        canvas.height = Math.max(1, Math.round(image.height * scale));
        canvas.getContext("2d").drawImage(image, 0, 0, canvas.width, canvas.height);
        selectedImage = canvas.toDataURL("image/jpeg", 0.8);
        imagePreview.src = selectedImage;
        imagePreview.hidden = false;
      } catch (error) {
        alert("تعذر تجهيز الصورة المختارة");
      } finally {
        saveBtn.disabled = false;
      }
    };
    image.src = reader.result;
  };
  reader.readAsDataURL(file);
};

detailsModal.onclick = function (e) {
  if (e.target === detailsModal) closeDetails();
};

document.getElementById("addBtn").onclick = function () {
  if (formPanel.classList.contains("open")) {
    closeForm();
  } else {
    clearForm();
    openForm();
  }
};

document.getElementById("menuBtn").onclick = function () {
  closeForm();
  searchPanel.classList.remove("open");
  searchInput.value = "";
  searchQuery = "";
  showRecipes();
  cardsArea.scrollTo({ top: 0, behavior: "smooth" });
};

document.getElementById("searchBtn").onclick = toggleSearch;

searchInput.oninput = function () {
  searchQuery = searchInput.value;
  showRecipes();
};

document.getElementById("clearBtn").onclick = function () {
  if (recipes.length === 0) return;
  if (confirm("هل تريد حذف جميع الوصفات؟")) {
    recipes = [];
    saveData();
    showRecipes();
  }
};

// ===== تشغيل أولي =====
showRecipes();
