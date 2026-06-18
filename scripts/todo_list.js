const todo_list=[{
    name:"make dinner",
    dueDate:'2026-6-16'
    },
    {name:"wash dishes",
    dueDate:'2026-6-17'
    }

];

renderTodoList();

function renderTodoList(){
    let todolistHtml='';
    
    for (let i=0;i<todo_list.length;i++){
    const html=`
    <div> ${todo_list[i].name}</div>
    <div> ${todo_list[i].dueDate}</div>
    <button onclick="
        todo_list.splice(${i},1);
        renderTodoList();
    " class="delete-button">Delete</button>
    `;
    todolistHtml+=html;
    }
    
    document.querySelector('.js-div').innerHTML=todolistHtml;
}

function addTodo(){
    const inputElement=document.querySelector('.js-name-input');

    const dateInputElement=document.querySelector('.js-date');
    const name=inputElement.value;
    const dueDate=dateInputElement.value;
    
    todo_list.push({name,dueDate});
    

    

    inputElement.value='';
    dateInputElement.value='';
    renderTodoList();
}