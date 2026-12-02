let add = document.querySelector(".add-item");
let tasks = [];
tasks = JSON.parse(localStorage.getItem("myTasks"));
// create Elements
function createElements() {
  let task = window.prompt("Entet the task");
  if (task != null && task != "") {
    let obj = {
      title: task,
      isDone: false,
    };
    tasks.push(obj);
    localStorage.setItem("myTasks", JSON.stringify(tasks));
    readElements();
  }
}
add.addEventListener("click", createElements);

// Read the Elements
let body = document.querySelector(".body");
function readElements() {
  let date = new Date();
  let year = date.getFullYear();
  let month = date.getMonth();
  let day = date.getDate();
  let hour = date.getHours();
  let minute = date.getMinutes();
  body.innerHTML = "";
  for (let index = 0; index < tasks.length; index++) {
    let content = `
        <div  class="row ${tasks[index].isDone ? "done" : ""}">
          <div class="details">
            <p>${tasks[index].title}</p>
            <span>${hour > 12 ? hour - 12 : hour}:${minute}|${year}-${month + 1}-${day}</span>
          </div>
          <div class="icons-crud">
            <div class="edit"><i class="fa-solid fa-pencil"></i></div>
            <div class="check ${tasks[index].isDone ? "cancel" : ""}"><i class="fa-solid ${tasks[index].isDone ? "fa-xmark" : "fa-check"} "></i></div>
            <div class="delete"><i class="fa-regular fa-trash-can"></i></div>
          </div>
        </div>
        `;
    body.innerHTML += content;
  }
  funDeleteItem();
  editElement();
  isTaskDone();
}
readElements();

// delete Element
function funDeleteItem() {
  let deleteItem = document.querySelectorAll(".delete");
  for (let index = 0; index < deleteItem.length; index++) {
    deleteItem[index].addEventListener("click", () => {
      tasks.splice(index, 1);
      localStorage.setItem("myTasks", JSON.stringify(tasks));
      readElements();
    });
  }
}

// update Element
function editElement() {
  let edit = document.querySelectorAll(".edit");
  for (let index = 0; index < edit.length; index++) {
    edit[index].addEventListener("click", () => {
      let newEdit = window.prompt("Edit The Task");
      if (newEdit != null && newEdit != "") {
        tasks[index].title = newEdit;
        localStorage.setItem("myTasks", JSON.stringify(tasks));
        readElements();
      }
    });
  }
}

// is task done
function isTaskDone() {
  let check = document.querySelectorAll(".check");
  for (let index = 0; index < check.length; index++) {
    check[index].addEventListener("click", () => {
      if (tasks[index].isDone == false) {
        tasks[index].isDone = true;
      } else {
        tasks[index].isDone = false;
      }
      localStorage.setItem("myTasks", JSON.stringify(tasks));
      readElements();
    });
  }
}
