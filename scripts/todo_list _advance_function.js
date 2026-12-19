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
    
    todo_list.forEach((todoObject,index)=>{
        const {name,dueDate}=todoObject;
        const html=`
        <div> ${name}</div>
        <div> ${dueDate}</div>
        <button class="delete-button js-delete-button">Delete</button>
        `;
        todolistHtml+=html;
    });
  
    
    document.querySelector('.js-div').innerHTML=todolistHtml;

    document.querySelectorAll('.js-delete-button').forEach((deleteButton,index)=>{
        deleteButton.addEventListener('click',()=>{
            todo_list.splice(index,1);
            renderTodoList();
        });

    });
}

document.querySelector('.js-add-button').addEventListener('click',()=>{
    addTodo();
});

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