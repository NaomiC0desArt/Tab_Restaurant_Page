import "./style.css";
import loadHome from "./home";
import loadMenu from "./menu";

console.log("We are serving");

const btns = document.querySelectorAll("button");

const active = document.querySelector(".active");

for (let i = 0; i < btns.length; i++) {
  btns[i].onclick = function () {
    let move = (100 / btns.length) * i;
    active.style.left = move + "%";
  };
}

const content = document.querySelector("#content");

function cleanContent() {
  content.innerHTML = "";
}

const tabs = document.querySelector(".tabs");

tabs.addEventListener("click", (event) => {
  let target = event.target;

  switch (target.id) {
    case "home":
      cleanContent();
      loadHome(content);
      break;
    case "menu":
      cleanContent();
      loadMenu(content);
      break;
    case "contact":
      cleanContent();
      break;
  }
});

loadHome(content);
