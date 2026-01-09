const textInput = document.getElementById("text");
const taskBtn = document.getElementById("taskBtn");
const todoList = document.querySelector(".list");

let todos = fetchTodos();//list to all the functions
console.log(todos);
displayTodos();
function addTask(e){
    e.preventDefault();
    let inputValue = textInput.value.trim();``
    if (inputValue === ""){
        alert("must enter a valid task");
        return;
    }
    const li = document.createElement("li");
    li.innerHTML=`${inputValue}<button class="delete">Delete</button>`;
    todos.push(inputValue);
    todoList.appendChild(li);
    saveTodo();
    textInput.value = "";
    //HANDLE TASK DELETION
    const deleteBtn = li.querySelector(".delete");
    deleteBtn.addEventListener("click",()=>{
        li.remove();//remove from UI
        todos = todos.filter((elem)=> elem !== inputValue);
        saveTodo();//save the new list on localstorage
    });
}
//save the items to localstorage
function saveTodo(){
    const json = JSON.stringify(todos);
    localStorage.setItem("todo", json);
}
//fetch the task from local storage
function fetchTodos(){
    const tasks = localStorage.getItem("todo") || "[]";
    return JSON.parse(tasks);
}
function displayTodos(){

    todos.forEach((element) => {
        const li = document.createElement("li");
        li.innerHTML = `${element}<button class="delete">Delete</button>`;
        todoList.appendChild(li);
    });

}

taskBtn.addEventListener("click", addTask);