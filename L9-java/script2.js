// 1. Array banao
let nums = [5, 12, 3, 45, 8];

// 2. Function: sabse bada nikalne wala
function findLargest(arr) {
  let largest = arr[0];

  for(let i = 1; i < arr.length; i++) {
    if(arr[i] > largest) {
      largest = arr[i];
    }
  }

  return largest;
}

// 3. Function: Button dabne pe kya hoga
function showLargest() {
  let ans = findLargest(nums); // function call kiya

  // Result ko HTML me dikha do
  document.getElementById("result").innerText = "Largest Number is: " + ans;
}