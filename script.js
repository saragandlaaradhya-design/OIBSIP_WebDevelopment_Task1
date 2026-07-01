const display = document.getElementById("display");
const buttons = document.querySelectorAll("button");

let expression = "";

buttons.forEach(button => {
    button.addEventListener("click", () => {
        const value = button.innerText;

        if (value === "AC") {
            expression = "";
            display.value = "";
        } 
        else if (value === "DEL") {
            expression = expression.slice(0, -1);
            display.value = expression;
        } 
        else if (value === "=") {
            try {
                expression = eval(expression).toString();
                display.value = expression;
            } catch {
                display.value = "Error";
                expression = "";
            }
        } 
        else {
            expression += value;
            display.value = expression;
        }
    });
});

document.addEventListener("keydown", (e) => {
    if ((e.key >= "0" && e.key <= "9") || "+-*/.%".includes(e.key)) {
        expression += e.key;
        display.value = expression;
    } 
    else if (e.key === "Enter") {
        e.preventDefault();
        try {
            expression = eval(expression).toString();
            display.value = expression;
        } catch {
            display.value = "Error";
            expression = "";
        }
    } 
    else if (e.key === "Backspace") {
        expression = expression.slice(0, -1);
        display.value = expression;
    } 
    else if (e.key === "Escape") {
        expression = "";
        display.value = "";
    }
});