const todo = document.querySelector("#to-do");
const progress = document.querySelector("#progress");
const done = document.querySelector("#done");
const modal = document.querySelector(".modal");
const bg = document.querySelector(".bg");
const addBtn = document.querySelector("#add-task-btn");
const columns = [todo, progress, done ];

let dragElement = null;


function updatecount() {
    columns.forEach((column) => {
      const tasksInColumn = column.querySelectorAll(".goal");
      const count = column.querySelector(".task-count");

      if (count) {
        count.innerHTML = tasksInColumn.length;
      }
    });
}

const tasks = document.querySelectorAll(".goal");
tasks.forEach(function (task) {
  task.addEventListener("dragstart", function () {
    dragElement = task;
  });
});

function addDrag(choose) {
  choose.addEventListener("dragenter", (e) => {
    e.preventDefault();
    choose.classList.add("effect");
  });

  choose.addEventListener("dragleave", (e) => {
    e.preventDefault();
    choose.classList.remove("effect");
  });

  choose.addEventListener("dragover", (e) => {
    e.preventDefault();
  });

  choose.addEventListener("drop", (e) => {
    e.preventDefault();
    choose.appendChild(dragElement);
    choose.classList.remove("effect");

    updatecount();

    saveTasks();
  });
}
  columns.forEach(addDrag);
  // addDrag(todo);
  // addDrag(progress);
  // addDrag(done);


addBtn.addEventListener("click", () => {
  modal.classList.add("active");
});
bg.addEventListener("click", () => {
  modal.classList.toggle("active");
});

function createTask() {
  const titleInp = document.querySelector("#add-title-input");
  const descInp = document.querySelector("#add-desc-input");

  if (titleInp.value.trim() === "" || descInp.value.trim() === "") {
    alert("Please fill in both the title and description fields.");
    return;
  }

  let newtask = document.createElement("div");
  newtask.setAttribute("draggable", "true");
  newtask.classList.add("goal");

  let h3 = document.createElement("h3");
  h3.textContent = titleInp.value;

  let p = document.createElement("p");
  p.classList.add("task-discription");
  p.textContent = descInp.value;

  let deleteBtn = document.createElement("button");
  deleteBtn.classList.add("deletBtn");
  deleteBtn.textContent = "Delete";

  deleteBtn.addEventListener("click", function () {
    newtask.remove();
    saveTasks();
    updatecount();
  });

  newtask.addEventListener("dragstart", function () {
    dragElement = newtask;
  });

  newtask.appendChild(h3);
  newtask.appendChild(p);
  newtask.appendChild(deleteBtn);
  todo.appendChild(newtask);

  updatecount();

  saveTasks();
  titleInp.value = "";
  descInp.value = "";
}
function saveTasks() {
  const allData = document.querySelectorAll(".goal");
  const data = [];

  allData.forEach((task) => {
    const title = task.querySelector("h3").textContent;
    const desc = task.querySelector(".task-discription").textContent;
    const parent = task.parentElement.id;

    data.push({ Title: title, Desc: desc, Parent: parent });
  });

  localStorage.setItem("tasks", JSON.stringify(data));
}
function loadTask() {
  let data = JSON.parse(localStorage.getItem("tasks")) || [];

  data.forEach((item) => {
    let newtask = document.createElement("div");
    newtask.setAttribute("draggable", "true");
    newtask.classList.add("goal");

    let h3 = document.createElement("h3");
    h3.textContent = item.Title;

    let p = document.createElement("p");
    p.classList.add("task-discription");
    p.textContent = item.Desc;

    let deleteBtn = document.createElement("button");
    deleteBtn.classList.add("deletBtn");
    deleteBtn.textContent = "Delete";

    deleteBtn.addEventListener("click", function () {
      newtask.remove();
      saveTasks();
      updatecount();
    });

    newtask.addEventListener("dragstart", function () {
      dragElement = newtask;
    });

    

    newtask.appendChild(h3);
    newtask.appendChild(p);
    newtask.appendChild(deleteBtn);
    document.getElementById(item.Parent).appendChild(newtask);
    
  });
    updatecount();

}

let addTaskBtn = document.querySelector("#add-task-submit");
addTaskBtn.addEventListener("click", function () {
  modal.classList.remove("active");
  createTask();
});
loadTask();
