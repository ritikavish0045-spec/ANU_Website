// ===== Q1 CODE =====
function runQ1() {
  let arr = ["I", "go", "home"];
  
  arr.push("now");        // end me add
  arr.unshift("let");     // start me add
  arr.splice(2, 1);       // index 2 se 1 item hatao = "go"
  
  document.getElementById("q1").innerHTML = 
    "Final Array: <b>[" + arr + "]</b>";
}

// ===== Q2 CODE =====
function runQ2() {
  let prices = [100, 250, 50, 800, 120];
  
  // map: 18% GST add
  let withGST = prices.map(price => price + (price * 0.18));
  
  // filter: 200+ wale
  let expensive = prices.filter(price => price > 200);
  
  document.getElementById("q2").innerHTML = 
    "Original: [" + prices + "] <br>" +
    "After 18% GST: [" + withGST.map(n => n.toFixed(0)) + "] <br>" +
    "Expensive >200: [" + expensive + "]";
}

// ===== Q3 CODE =====
function runQ3() {
  let orders = [
    {item: "Pizza", price: 400},
    {item: "Burger", price: 150},
    {item: "Coke", price: 60}
  ];

  // reduce se total
  let total = orders.reduce((sum, order) => sum + order.price, 0);
  
  document.getElementById("q3").innerHTML = 
    "Items: Pizza, Burger, Coke <br>" +
    "<b>Total Bill: ₹" + total + "</b>"; // 610
}

// ===== Q4 CODE =====
let fruits = ["Apple", "Banana"];

function showFruits() {
  let ul = document.getElementById("fruitList");
  ul.innerHTML = ""; // pehle khali
  fruits.forEach(fruit => {
    ul.innerHTML += `<li>${fruit}</li>`;
  });
}

function addFruit() {
  let input = document.getElementById("fruit");
  let newFruit = input.value;

  if(newFruit !== "") {
    fruits.push(newFruit); // array me add
    input.value = "";      // input khali
    showFruits();          // list update
  }
}

// page load pe list dikha do
showFruits();