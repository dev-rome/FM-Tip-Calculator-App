"use strict";

const billInput = document.querySelector("#bill");
const peopleInput = document.querySelector("#people");
const tipOptions = document.querySelector("#tip-options");
const tipAmount = document.querySelector("#tip-amount");
const totalAmount = document.querySelector("#total-amount");
const customTip = document.querySelector("#custom-tip");
const tipButtons = document.querySelectorAll(".tip-option__input");

function calculateTip() {
    const billTotal = Number(billInput.value);
    const peopleTotal = Number(peopleInput.value);
    const tipChecked = document.querySelector('input[name="tip"]:checked');
    let tipPercent = 0;
    if (tipChecked) {
        tipPercent = Number(tipChecked.value);
    }
    if (customTip.value) {
        tipPercent = Number(customTip.value);
    }
    const tipTotal = billTotal * (tipPercent / 100);
    let tipPerPerson = 0;
    let totalPerPerson = 0;
    if (peopleTotal >= 1) {
        tipPerPerson = tipTotal / peopleTotal;
        totalPerPerson = (billTotal + tipTotal) / peopleTotal;
    }
    tipAmount.textContent = `$${tipPerPerson.toFixed(2)}`;
    totalAmount.textContent = `$${totalPerPerson.toFixed(2)}`;
}

function clearTipButtons() {
    const tipChecked = document.querySelector('input[name="tip"]:checked');
    if (tipChecked) {
        tipChecked.checked = false;
    }
}

function clearCustomValue() {
    customTip.value = "";
}

billInput.addEventListener("input", calculateTip);
peopleInput.addEventListener("input", calculateTip);
tipOptions.addEventListener("input", calculateTip);
customTip.addEventListener("input", clearTipButtons);
tipButtons.forEach((button) => {
    button.addEventListener("input", clearCustomValue);
});