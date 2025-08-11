let display = document.getElementById("display");

function appendNumber(number) {
    display.value += number;
}

function appendOperator(operator) {
    if (display.value === "" || isNaN(display.value.slice(-1))) {
        return; // Avoid double operators
    }
    display.value += operator;
}

function clearDisplay() {
    display.value = "";
}

function deleteLast() {
    display.value = display.value.slice(0, -1);
}

function calculate() {
    try {
        display.value = eval(display.value); // Not for production, but okay for basic project
    } catch {
        display.value = "Error";
    }
}
