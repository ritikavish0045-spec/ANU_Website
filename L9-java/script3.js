// 1. Product ki list - Array of Objects
const products = [
  { name: "Laptop", price: 55000 },
  { name: "Mouse", price: 1200 },
  { name: "Keyboard", price: 3500 },
  { name: "Headphone", price: 2500 },
];

// 2. Products ko screen pe dikhana
function showProducts() {
  let productDiv = document.getElementById("products");

  products.forEach((item, index) => {
    productDiv.innerHTML += `
      <div>
        <input type="checkbox" id="item${index}" date-price="${item.price}">
        <label for="item${index}">${item.name} - ₹${item.price}</label>
      </div>
    `;
  });
}
showProducts(); // function ko call kar diya


// 3. Total calculate karne wala function
function calculateTotal() {
  let total = 0;

  // sirf checked wale checkbox lo
  const checkedItems = document.querySelectorAll('input[type="checkbox"]:checked');
  
  checkedItems.forEach(cb => {
    total = total + parseInt(cb.getAttribute("date-price"));
  });

  document.getElementById("total").innerText = "Total: ₹" + total;
}