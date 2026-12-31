const storyEl = document.getElementById("text");
const choiceEl = document.getElementById("choices");
const itemsEl = document.getElementById("items");
const menuEl = document.getElementById("menu");
const selectionIndicator = document.createElement("span");
const arrIntroPlayed = [];

selectionIndicator.textContent = "> ";

let story; // full json
let scene; // each scene

setInterval(() => {
  document.querySelector(".blinker").style.opacity = 0;
  setTimeout(() => {
    document.querySelector(".blinker").style.opacity = 100;
  }, 500);
}, 1000);

document.addEventListener("keydown", (event) => {
  if (!menuEl.classList.contains("hidden")) {
    setTimeout(() => {
      menuEl.classList.add("hidden");
    }, 1000);
    menuEl.style.opacity = 0;
    return;
  }

  // turns all selections into an array
  let options = Array.from(document.querySelectorAll(".selection"));

  // gets index of the selected element in the array
  let i = options.findIndex((op) => op.id == "selected");

  // events for arrow key movement
  if (event.key == "ArrowUp" || event.key == "ArrowDown") {
    // breaks if selection is top / bottom of list
    if (
      (i == 0 && event.key == "ArrowUp") ||
      (i == options.length - 1 && event.key == "ArrowDown")
    ) {
      return;
    }

    // changes highlight up / down
    document.getElementById("selected").removeAttribute("id");
    if (event.key == "ArrowUp") {
      selectionIndicator.remove();
      options[i - 1].id = "selected";
      document.getElementById("selected").prepend(selectionIndicator);
    } else {
      selectionIndicator.remove();
      options[i + 1].id = "selected";
      document.getElementById("selected").prepend(selectionIndicator);
    }
  }

  // events for enter selection
  if (event.key == "Enter") {
    options[i].click();
  }
});

async function init() {
  const response = await fetch("story.json");
  story = await response.json();
  scene = story.start;
  renderScene();
}

function renderScene() {
  switch (scene) {
    case story.deny2:
      document.body.style.backgroundColor = "#000075";
      break;
    case story.deny4:
      document.body.style.backgroundColor = "#000047";
      break;
    case story.return:
      window.location.replace("https://online.heycallie.net");
      break;
  }

  storyEl.innerHTML = scene.text;
  choiceEl.innerHTML = "";

  if (scene.giveItem && !itemsEl.textContent.includes(scene.giveItem)) {
    const el = document.createElement("div");
    el.className = "item";
    el.innerHTML = scene.giveItem;
    itemsEl.appendChild(el);
  }

  if (scene.signal && !arrIntroPlayed.includes(scene.signal)) {
    menuEl.classList.remove("hidden");
    menuEl.innerHTML = scene.signalText;
    arrIntroPlayed.push("dayOne");
  }

  scene.choices.forEach((choice, i) => {
    const el = document.createElement("div");
    el.className = "selection";
    switch (choice.signal) {
      case "memory":
        el.classList.add("memory");
        break;
    }

    if (i === 0) el.id = "selected";
    el.innerHTML = choice.label;
    el.addEventListener("click", () => {
      scene = story[choice.next];
      renderScene();
    });
    choiceEl.appendChild(el);
  });

  document.getElementById("selected").prepend(selectionIndicator);
}

init();
