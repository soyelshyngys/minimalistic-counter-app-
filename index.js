const countDisplay = document.getElementById("count-el");
const entriesDisplay = document.getElementById("entries");
const entries = [];
let count = 0;

function setCount(value) {
  count = value;
  countDisplay.value = count;
}

function saveCount() {
  entries.push(count);
  entriesDisplay.textContent = entries.join(" - ");
  setCount(0);
}

function clearCounts() {
  entries.length = 0;
  entriesDisplay.textContent = "";
  setCount(0);
}

document
  .getElementById("increment-btn")
  .addEventListener("click", () => setCount(count + 1));
document.getElementById("save-btn").addEventListener("click", saveCount);
document.getElementById("delete-btn").addEventListener("click", clearCounts);
