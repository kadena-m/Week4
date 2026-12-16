
const value1 = document.getElementById("value1");
const value2 = document.getElementById("value2");
const operator = document.getElementById("operator");
const result = document.getElementById("result");

function calculate() {
    if (value1.value === "" || value2.value === "") {
        result.textContent = "両方の数値を入力してください";
        return;
    }

    const num1 = Number(value1.value);
    const num2 = Number(value2.value);
    let answer;

    switch (operator.value) {
        case "+":
            answer = num1 + num2;
            break;
        case "-":
            answer = num1 - num2;
            break;
        case "*":
            answer = num1 * num2;
            break;
        case "/":
            if (num2 === 0) {
                result.textContent = "0で割る事はできません。";
                return;
            }
            answer = num1 / num2;
            break;
    }

    const symbol = {
        "+": "＋",
        "-": "－",
        "*": "×",
        "/": "÷"
    }[operator.value];

    result.textContent = `${num1} ${symbol} ${num2} = ${answer}`;
}

value1.addEventListener("input", calculate);
value2.addEventListener("input", calculate);
operator.addEventListener("change", calculate);

calculate();