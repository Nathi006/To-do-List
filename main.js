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
todoList.addEventListener("click", (e)=>{
    if (e.target.classList.contains("delete")){
        const taskItem = e.target.parentElement;
        const taskText = taskItem.firstChild.textContent.trim();

        taskItem.remove();
        todos = todos.filter(task=> task !== taskText);
        saveTodo();
    }
});
taskBtn.addEventListener("click", addTask);