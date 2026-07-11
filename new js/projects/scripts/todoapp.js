let todoList = [];

function addTodo() {
    let input = document.querySelector('#To-Do-input');
    let date = document.querySelector('#todo-date');
    let todoItem = input.value;
    let tododate = date.value;

    todoList.push(
        {
            item:todoItem,
            dueDate:tododate
        });
    input.value = '';
    date.value = '';

    displayItems();
}

function displayItems() {
    let display = document.querySelector('.todo-container');

    let html = '';

    for (let i = 0; i < todoList.length; i++) {
       let { item, dueDate } = todoList[i];
      
       html += `
            <span>${item}</span>
            <span>${dueDate}</span>
            
            <button  class="button-delete" onclick="todoList.splice(${i},1 ); displayItems();">
              Delete
            </button>`;
    }

    display.innerHTML = html;
}