let products = ["Bánh mì", "Sữa", "Mì tôm"];
let selectedIndex = -1;

function displayProducts() {
  const tbody = document.querySelector("#productTable tbody");
  tbody.innerHTML = "";

  products.forEach((product, index) => {
    const row = document.createElement("tr");

    row.innerHTML = `
      <td>${index + 1}</td>
      <td onclick="selectProduct(${index})">${product}</td>
      <td><button onclick="deleteProduct(${index})">Xoá</button></td>
    `;

    tbody.appendChild(row);
  });
}

function addProduct() {
  const newName = document.getElementById("newProduct").value.trim();
  if (newName) {
    products.push(newName);
    alert("Đã thêm sản phẩm!");
    document.getElementById("newProduct").value = "";
    displayProducts();
  } else {
    alert("Vui lòng nhập tên sản phẩm!");
  }
}

function selectProduct(index) {
  selectedIndex = index;
  document.getElementById("editProduct").value = products[index];
}

function updateProduct() {
  const newName = document.getElementById("editProduct").value.trim();
  if (selectedIndex === -1) {
    alert("Vui lòng chọn sản phẩm để sửa!");
    return;
  }
  if (newName) {
    products[selectedIndex] = newName;
    alert("Đã cập nhật sản phẩm!");
    selectedIndex = -1;
    document.getElementById("editProduct").value = "";
    displayProducts();
  } else {
    alert("Tên sản phẩm không được để trống!");
  }
}

function deleteProduct(index) {
  if (confirm("Bạn có chắc muốn xoá sản phẩm này?")) {
    products.splice(index, 1);
    displayProducts();
  }
}

displayProducts();
