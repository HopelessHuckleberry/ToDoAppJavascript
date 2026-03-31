const input = document.getElementById("todoInput");
const addBtn = document.querySelector('button');
const todoList = document.querySelector('.todo-list');

function addTodo() {
  const value = input.value.trim();

  if (value === '') return;

  const li = document.createElement('li');
  li.textContent = value;

  todoList.appendChild(li);

  input.value = '';
}

addBtn.addEventListener('click', addTodo);

input.addEventListener('keydown', function (event) {

if (event.key === 'Enter') {
event.preventDefault();
addTodo();
} 
})