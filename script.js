let par = document.getElementById("message");
par.textContent = "Добро пожаловать в JavaScript!";

let divs = document.getElementsByClassName("box");
for (let i = 0; i < divs.length; i++) {
  divs[i].style.backgroundColor = "lightgreen";
}

let text = document.querySelector("#text");
text.textContent = "Hey there!";
let boxes = document.querySelectorAll(".box");
boxes.forEach((box) => {
  box.style.backgroundColor = "red";
});

let highLt = document.querySelectorAll(".highlight");
highLt.forEach((hl) => {
  hl.style.color = "red";
});
