const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');

let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
renderTasks();

addBtn.addEventListener('click', () => {
  const text = taskInput.value.trim();
  if(text === '') return alert('Task khali nahi ho sakta');
  tasks.push({text, completed: false});
  taskInput.value = '';
  update();
});

function update() {
  localStorage.setItem('tasks', JSON.stringify(tasks));
  renderTasks();
}

function renderTasks() {
  taskList.innerHTML = '';
  tasks.forEach((task, i) => {
    const li = document.createElement('li');
    li.className = task.completed? 'completed' : '';
    li.innerHTML = `
      <input type="checkbox" ${task.completed? 'checked' : ''} onclick="toggle(${i})">
      <span>${task.text}</span>
      <button onclick="del(${i})">Delete</button>
    `;
    taskList.appendChild(li);
  });
}

function toggle(i){ tasks[i].completed =!tasks[i].completed; update(); }
function del(i){ tasks.splice(i,1); update(); }