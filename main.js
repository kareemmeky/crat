
// let name=document.getElementById("name")
// let price=document.getElementById("price")
// let taxes=document.getElementById("taxes")
// let ads=document.getElementById("ads")
// let discount=document.getElementById("discount")
// let total=document.getElementById("total")
// let count=document.getElementById("count")
// let category=document.getElementById("category")
// let create=document.getElementById("create")
// let search=document.getElementById("search")
// let searchTitle=document.getElementById("searchTitle")
// let searchCategory=document.getElementById("searchCategory")
// let tbody=document.getElementById("tbody")

// total.onclick=()=>{
// function getotal(){

//      if(price.value!=''){
//          total.innerHTML=(+price.value + +taxes.value + +ads.value)-+discount.value
    
//       total.style.backgroundColor='#040'

//  }
//  else{
//       total.style.backgroundColor='#94112c'  
//  }


// }
// getotal()

// }



// // !!!!!!!!!11
// let x=0;


// create.onclick=()=>{
// if(name.value !=""){
// for (let i = 0; i <=(+count.value); i++) {
//     tbody.innerHTML+=`
//            <td>${x++}</td>
//            <td>${name.value}</td>
//            <td>${price.value}</td>
//            <td>${taxes.value}</td>
//            <td>${ads.value}</td>
//            <td>${discount.value}</td>
//            <td>${total.innerHTML}</td>
//            <td>${category.value}</td>
//            <td><button class="update">update</button></td>
//            <td><button class="delete">delete</button></td> 
//     `
// }


// taxes.value=''
// name.value=''
// price.value=''
// discount.value=''
// ads.value=''
// count.value=''
// category.value=''
// total.innerHTML='total'

// }

// else{
//     window.alert("اكتب اسم المنتج ي غبي☹️")
// }
// }

// let deleteAll=document.getElementById("deleteAll")
// deleteAll.onclick=()=>{
    
//   tbody.innerHTML=""

// }

// // !!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
// // 1. تحديد نوع البحث
// let searchMode = 'title';

// // 2. زرار Search by Title
// searchTitle.onclick = () => {
//   searchMode = 'title';
//   search.placeholder = 'Search by Title';
//   search.focus();
// };

// // 3. زرار Search by Category
// searchCategory.onclick = () => {
//   searchMode = 'category';
//   search.placeholder = 'Search by Category';
//   search.focus();
// };

// // 4. تنفيذ البحث تلقائياً مع كل حرف
// search.oninput = function () {
//   let value = search.value.toLowerCase();
//   let rows = document.querySelectorAll("tbody tr");
  
//   rows.forEach(row => {
//     let text = '';
//     if (searchMode === 'title') {
//       text = row.children[1].textContent.toLowerCase(); // title
//     } else {
//       text = row.children[7].textContent.toLowerCase(); // category
//     }

//     if (text.includes(value)) {
//       row.style.display = '';
//     } else {
//       row.style.display = 'none';
//     }
//   });
// };

// // !!!!!!!!1

// // 1. تعريف array المنتجات (من localStorage لو فيه)
// let products = JSON.parse(localStorage.getItem("products")) || [];

// // 2. عرض البيانات في الجدول
// function showData() {
//   tbody.innerHTML = '';
//   products.forEach((item, index) => {
//     tbody.innerHTML += `
//       <tr>
//         <td>${index + 1}</td>
//         <td>${item.name}</td>
//         <td>${item.price}</td>
//         <td>${item.taxes}</td>
//         <td>${item.ads}</td>
//         <td>${item.discount}</td>
//         <td>${item.total}</td>
//         <td>${item.category}</td>
//         <td><button class="update" onclick="updateItem(${index})">update</button></td>
//         <td><button class="delete" onclick="deleteItem(${index})">delete</button></td>
//       </tr>
//     `;
//   });
// }

// // 3. زرار Create — مع حفظ في localStorage
// create.onclick = () => {
//   if (name.value !== "") {
//     let countValue = +count.value || 1;

//     for (let i = 0; i < countValue; i++) {
//       let newProduct = {
//         name: name.value,
//         price: price.value,
//         taxes: taxes.value,
//         ads: ads.value,
//         discount: discount.value,
//         total: (+price.value + +taxes.value + +ads.value) - +discount.value,
//         category: category.value
//       };
//       products.push(newProduct);
//     }

//     // تخزين في localStorage
//     localStorage.setItem("products", JSON.stringify(products));

//     // تنظيف الفورم
//     name.value = '';
//     price.value = '';
//     taxes.value = '';
//     ads.value = '';
//     discount.value = '';
//     count.value = '';
//     category.value = '';
//     total.innerHTML = 'total';
//     total.style.backgroundColor = '#94112c';

//     showData(); // إعادة عرض الجدول
//   } else {
//     alert("اكتب اسم المنتج يا غالي 🧠");
//   }
// };

// // 4. زرار Delete فردي
// function deleteItem(index) {
//   products.splice(index, 1);
//   localStorage.setItem("products", JSON.stringify(products));
//   showData();
// }

// // 5. زرار Delete All
// deleteAll.onclick = () => {
//   if (confirm("هل أنت متأكد من حذف كل المنتجات؟")) {
//     products = [];
//     localStorage.removeItem("products");
//     showData();
//   }
// };

// // 6. عرض البيانات عند تحميل الصفحة
// showData();

// // !!!!!!!!!!!!!!!!!!!!!1


// document.addEventListener("click", function(e) {
//   if (e.target.classList.contains("delete")) {
//     e.target.closest("tr").remove();
//   }
// });


// // !!!!!!!!!!!!!!!!!!!!!!!!!1

// let isUpdate = false;
// let updateIndex = null;

// // عند الضغط على زر update
// function updateItem(index) {
//   // نملأ القيم في الفورم من العنصر اللي عايزين نعدله
//   let item = products[index];
//   name.value = item.name;
//   price.value = item.price;
//   taxes.value = item.taxes;
//   ads.value = item.ads;
//   discount.value = item.discount;
//   category.value = item.category;
//   total.innerHTML = +item.price + +item.taxes + +item.ads - +item.discount;
//   total.style.backgroundColor = "#040";

//   // نخزن الـ index ونفعّل وضع التعديل
//   isUpdate = true;
//   updateIndex = index;
//   create.innerHTML = "Update";
// }

// // داخل كود create.onclick
// create.onclick = () => {
//   let newProduct = {
//     name: name.value,
//     price: price.value,
//     taxes: taxes.value,
//     ads: ads.value,
//     discount: discount.value,
//     total: (+price.value + +taxes.value + +ads.value) - +discount.value,
//     category: category.value
//   };

//   if (name.value !== "") {
//     if (isUpdate) {
//       products[updateIndex] = newProduct;
//       isUpdate = false;
//       updateIndex = null;
//       create.innerHTML = "Create";
//     } else {
//       let countValue = +count.value || 1;
//       for (let i = 0; i < countValue; i++) {
//         products.push(newProduct);
//       }
//     }

//     // حفظ وتحديث
//     localStorage.setItem("products", JSON.stringify(products));
//     clearForm();
//     showData();
//   } else {
//     alert("اكتب اسم المنتج يا غالي");
//   }
// };

// // دالة تفريغ الفورم
// function clearForm() {
//   name.value = "";
//   price.value = "";
//   taxes.value = "";
//   ads.value = "";
//   discount.value = "";
//   count.value = "";
//   category.value = "";
//   total.innerHTML = "total";
//   total.style.backgroundColor = "#94112c";
// }


// // !!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!11


// // 1. مسح عنصر واحد باستخدام الزر "delete" لكل صف
// function deleteItem(index) {
//   // نحذف العنصر من المصفوفة
//   products.splice(index, 1);

//   // نحدّث البيانات في localStorage
//   localStorage.setItem("products", JSON.stringify(products));

//   // نعيد عرض البيانات
//   showData();
// }

// // 2. زرار deleteAll اللي بيمسح كل المنتجات من localStorage والجدول
// deleteAll.onclick = () => {
//   if (confirm("هل أنت متأكد من حذف كل المنتجات؟")) {
//     products = [];
//     localStorage.removeItem("products");
//     showData();
//   }
// };

// // 3. في دالة showData تأكد إن زر delete بيستخدم deleteItem(index)
// function showData() {
//   tbody.innerHTML = '';
//   products.forEach((item, index) => {
//     tbody.innerHTML += `
//       <tr>
//         <td>${index + 1}</td>
//         <td>${item.name}</td>
//         <td>${item.price}</td>
//         <td>${item.taxes}</td>
//         <td>${item.ads}</td>
//         <td>${item.discount}</td>
//         <td>${item.total}</td>
//         <td>${item.category}</td>
//         <td><button class="update" onclick="updateItem(${index})">update</button></td>
//         <td><button class="delete" onclick="deleteItem(${index})">delete</button></td>
//       </tr>
//     `;
//   });
// }





// المتغيرات الأساسية
let name = document.getElementById("name");
let price = document.getElementById("price");
let taxes = document.getElementById("taxes");
let ads = document.getElementById("ads");
let discount = document.getElementById("discount");
let total = document.getElementById("total");
let count = document.getElementById("count");
let category = document.getElementById("category");
let create = document.getElementById("create");
let search = document.getElementById("search");
let searchTitle = document.getElementById("searchTitle");
let searchCategory = document.getElementById("searchCategory");
let tbody = document.getElementById("tbody");
let deleteAll = document.getElementById("deleteAll");

// حساب التوتال تلقائي
function getTotal() {
  if (price.value !== "") {
    total.innerHTML = (+price.value + +taxes.value + +ads.value) - +discount.value;
    total.style.backgroundColor = "#040";
  } else {
    total.innerHTML = "total";
    total.style.backgroundColor = "#94112c";
  }
}
price.oninput = getTotal;
taxes.oninput = getTotal;
ads.oninput = getTotal;
discount.oninput = getTotal;

// تحميل البيانات من localStorage أو إنشاء مصفوفة جديدة
let products = JSON.parse(localStorage.getItem("products")) || [];

// دالة عرض البيانات في الجدول
function showData() {
  tbody.innerHTML = '';
  products.forEach((item, index) => {
    tbody.innerHTML += `
      <tr>
        <td>${index + 1}</td>
        <td>${item.name}</td>
        <td>${item.price}</td>
        <td>${item.taxes}</td>
        <td>${item.ads}</td>
        <td>${item.discount}</td>
        <td>${item.total}</td>
        <td>${item.category}</td>
        <td><button class="update" onclick="updateItem(${index})">update</button></td>
        <td><button class="delete" onclick="deleteItem(${index})">delete</button></td>
      </tr>
    `;
  });
}
showData();

// تفريغ الفورم
function clearForm() {
  name.value = "";
  price.value = "";
  taxes.value = "";
  ads.value = "";
  discount.value = "";
  count.value = "";
  category.value = "";
  total.innerHTML = "total";
  total.style.backgroundColor = "#94112c";
}

// متغيرات التعديل
let isUpdate = false;
let updateIndex = null;

// زر Create / Update
create.onclick = () => {
  let newProduct = {
    name: name.value,
    price: price.value,
    taxes: taxes.value,
    ads: ads.value,
    discount: discount.value,
    total: (+price.value + +taxes.value + +ads.value) - +discount.value,
    category: category.value
  };

  if (name.value !== "") {
    if (isUpdate) {
      products[updateIndex] = newProduct;
      isUpdate = false;
      updateIndex = null;
      create.innerHTML = "Create";
    } else {
      let countValue = +count.value || 1;
      for (let i = 0; i < countValue; i++) {
        products.push(newProduct);
      }
    }

    localStorage.setItem("products", JSON.stringify(products));
    clearForm();
    showData();
  } else {
    alert("اكتب اسم المنتج يا غبي");
  }
};

// تعديل منتج
function updateItem(index) {
  let item = products[index];
  name.value = item.name;
  price.value = item.price;
  taxes.value = item.taxes;
  ads.value = item.ads;
  discount.value = item.discount;
  category.value = item.category;
  total.innerHTML = item.total;
  total.style.backgroundColor = "#040";

  isUpdate = true;
  updateIndex = index;
  create.innerHTML = "Update";
}

// حذف عنصر فردي
function deleteItem(index) {
  products.splice(index, 1);
  localStorage.setItem("products", JSON.stringify(products));
  showData();
}

// حذف كل العناصر
deleteAll.onclick = () => {
  if (confirm("هل أنت متأكد من حذف كل المنتجات؟")) {
    products = [];
    localStorage.removeItem("products");
    showData();
  }
};

// البحث
let searchMode = 'title';

searchTitle.onclick = () => {
  searchMode = 'title';
  search.placeholder = 'Search by Title';
  search.focus();
};
searchCategory.onclick = () => {
  searchMode = 'category';
  search.placeholder = 'Search by Category';
  search.focus();
};

search.oninput = function () {
  let value = search.value.toLowerCase();
  let rows = document.querySelectorAll("tbody tr");

  rows.forEach(row => {
    let text = '';
    if (searchMode === 'title') {
      text = row.children[1].textContent.toLowerCase();
    } else {
      text = row.children[7].textContent.toLowerCase();
    }

    row.style.display = text.includes(value) ? '' : 'none';
  });
};
