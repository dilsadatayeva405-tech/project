let plus = document.querySelector(".purple1");
let add = document.querySelector(".purple2");
let inputArea = document.querySelector(".inputArea");
let filter = document.querySelector(".image1 img");
let clear = document.querySelector(".image2");
let area1 = document.querySelector(".area1");
let task = document.querySelector(".task");

let value = false;


filter.addEventListener("click", (e) => {
  value = !value;
  if (value) {
    filter.setAttribute("src", "./Group 90.svg");
    filterAsc();
  }
  else {
    filter.setAttribute("src", "./Group 74.svg");
    filterDesc();
  }
  render();
});
filter.addEventListener("mouseenter", (e) => {
  if (value) { filter.setAttribute("src", "./Group 91.svg"); }
  else { filter.setAttribute("src", "./Group 73.svg"); }
});

filter.addEventListener("mouseleave", () => {
  filter.src = value ? "./Group 90.svg" : "./Group 74.svg";
});


clear.addEventListener("click", () => {
  area1.value = "";
});

clear.addEventListener("mouseenter", (e) => {
  e.target.src = "./Group 70.svg";
});
clear.addEventListener("mouseleave", (e) => {
  e.target.src = "./Group 77.svg";
});
function filterAsc() { arr.sort((a, b) => a.title.localeCompare(b.title)); }
function filterDesc() { arr.sort((a, b) => b.title.localeCompare(a.title)); }
let arr = [];
let id = 1;


add.addEventListener("click", addTask);

function addTask() {
  let input = document.querySelector(".inputArea input");
  let value = input.value.trim();

  if (value.length === 0) return;

  arr.push({
    id: id++,
    title: value,
  }

  )
  inputArea.style.display = "none";
  ;

  input.value = "";
  render();
}

function render() {
  task.innerHTML = "";

  if (arr.length === 0) {
    task.style.display = "none";
    inputArea.style.display = "flex";

    return;
  }

  task.style.display = "block";

  arr.forEach(createElement);
}

function createElement(item) {
  let div = document.createElement("div");
  let p = document.createElement("p");
  let input = document.createElement("input");
  let del = document.createElement("img");
  


  div.style.display = "flex";
  div.style.alignItems = "center";
  // div.style.justifyContent = "space-between";
  div.style.padding = "10px";
  div.style.height = "45px";
  div.style.marginBottom = "-15px";
  div.style.borderRadius = "10px";


  p.textContent = item.id + ".";
  p.style.fontSize = "16px";
  p.style.marginRight = "10px";
  p.style.fontWeight = "500";


  input.type = "text";
  input.value = item.title;
  input.style.border = "none";
  input.style.outline = "none";
  input.style.fontSize = "16px";
  input.style.flex = "1";
  input.style.marginLeft = "10px";

  input.addEventListener("input", (e) => {
    item.title = e.target.value;
  });


  del.src = "./Group 77.svg";
  del.style.cursor = "pointer";
  del.style.marginLeft = "-20px";
  del.style.marginRight = "15px";

  del.addEventListener("mouseenter", (e) => {
    e.target.src = "./Group 70.svg";
  });
  del.addEventListener("mouseleave", (e) => {
    e.target.src = "./Group 77.svg";
  });


  del.addEventListener("click", () => {
    arr = arr.filter((t) => t.id !== item.id);
    render();
  });

  div.appendChild(p);
  div.appendChild(input);
  div.appendChild(del);
  task.appendChild(div);
}
 add.addEventListener("click", addTask);


plus.addEventListener("click", () => {
  document.querySelector(".inputArea input").value = "";
  document.querySelector(".inputArea input").focus();
  inputArea.style.display = "block"
});