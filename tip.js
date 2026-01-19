const btn = document.querySelectorAll(".tip-buttons button");   
const customTip = document.getElementById("custom-tip");
const billInput = document.getElementById("bill-input");
const peopleInput = document.getElementById("people-input");
const tipAmountDisplay = document.getElementById("tip-amount");
const totalAmountDisplay = document.getElementById("total-amount");
const resetBtn = document.getElementById("reset-btn");

let bill = 0;
let people = 1;
let tipPercentage = 0;
function calculateTip() {
    if (people <= 0 || bill <= 0) {
        tipAmountDisplay.innerText = "$0.00";
        totalAmountDisplay.innerText = "$0.00";
        return;
    } 
    const tipAmount = (bill * tipPercentage) / people;
    const totalAmount = (bill / people) + tipAmount;
    tipAmountDisplay.innerText = `$${tipAmount.toFixed(2)}`;
    totalAmountDisplay.innerText = `$${totalAmount.toFixed(2)}`;
};



btn.forEach(button => {
    button.addEventListener("click", () => {
        tipPercentage = parseFloat(button.dataset.tip) / 100;

        if (!bill || !people) {
            tipAmountDisplay.innerText = "$0.00";
            totalAmountDisplay.innerText = "$0.00";
            return;
        }

        calculateTip();
    });
});



customTip.addEventListener("input", () => {
    tipPercentage = customTip.value / 100;
    calculateTip();
});

billInput.addEventListener("input", () => {
    bill = parseFloat(billInput.value);
    calculateTip();
});

peopleInput.addEventListener("input", () => {
    people = parseInt(peopleInput.value) || 1;
    calculateTip();
});

resetBtn.addEventListener("click", () => {
    bill = 0;
    people = 1;
    tipPercentage = 0;
    billInput.value = "";
    peopleInput.value = "";
    customTip.value = "";
    tipAmountDisplay.innerText = "$0.00";
    totalAmountDisplay.innerText = "$0.00";
});



