const billInput = document.getElementById("bill-input");
const tipSelectorBtns = document.getElementById("tip-selector-btns");
const customTip = document.getElementById("custom-tip");
const peopleInput = document.getElementById("people-input");
const peopleInputGroup = document.getElementById("people-input-group");
const resetBtn = document.getElementById("reset-btn");

const tipPerPerson = document.getElementById("output-tip-amount");
const totalPerPerson = document.getElementById("output-total");

// === state ===
let bill = 0.0;
let people = 1;
let tip = 0.0;

function calculateTip() {
  if (people >= 1) {
    const tipAmount = (bill * tip) / people;
    const total = (bill + bill * tip) / people;

    tipPerPerson.innerText = tipAmount.toFixed(2);
    totalPerPerson.innerText = total.toFixed(2);
  } else {
    tipPerPerson.innerText = "0.00";
    totalPerPerson.innerText = "0.00";
  }
  handleResetBtnState();
}
function resetCalculator() {
  billInput.value = "";
  peopleInput.value = "";
  customTip.value = "";

  bill = 0.0;
  people = 1;
  tip = 0.0;

  tipPerPerson.innerText = "0.00";
  totalPerPerson.innerText = "0.00";

  tipSelectorBtns
    .querySelectorAll(".active")
    .forEach((elm) => elm.classList.remove("active"));
  peopleInputGroup.classList.remove("error");

  resetBtn.disabled = true;
}

function handleResetBtnState() {
  const isBillEmpty = billInput.value === "";

  if (!isBillEmpty || tip > 0 || peopleInput.value !== "") {
    resetBtn.disabled = false;
  } else {
    resetBtn.disabled = true;
  }
}

billInput.addEventListener("input", (e) => {
  let val = parseFloat(e.target.value);
  if (isNaN(val)) {
    bill = 0;
  } else {
    bill = val;
  }

  calculateTip();
});

tipSelectorBtns.addEventListener("click", (e) => {
  if (e.target.tagName !== "BUTTON") return;

  tipSelectorBtns
    .querySelectorAll(".active")
    .forEach((elm) => elm.classList.remove("active"));
  const clickedBtn = e.target;
  clickedBtn.classList.add("active");

  customTip.value = "";

  if (clickedBtn.value) {
    tip = parseFloat(clickedBtn.value) / 100;
  }

  calculateTip();
});

customTip.addEventListener("input", (e) => {
  tipSelectorBtns
    .querySelectorAll(".active")
    .forEach((elm) => elm.classList.remove("active"));
  let val = parseFloat(customTip.value);
  if (isNaN(val)) {
    val = 0;
  }
  tip = val / 100;
  calculateTip();
});

peopleInput.addEventListener("input", (e) => {
  let val = parseFloat(peopleInput.value);

  if (val === 0) {
    peopleInputGroup.classList.add("error");
    peopleInputGroup.querySelector(".input-group__error-msg").innerText =
      "Can't be zero";
    people = 0;
  } else {
    peopleInputGroup.classList.remove("error");

    if (isNaN(val)) val = 0;

    people = val;
  }
  calculateTip();
});

resetBtn.addEventListener("click", function (e) {
  resetCalculator();
});
