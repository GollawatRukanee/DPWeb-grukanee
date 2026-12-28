
const form = document.getElementById("calculator");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const left = document.getElementById("left").value.trim();
    const right = document.getElementById("right").value.trim();
    const operator = document.getElementById("operator").value;

    if (!/^\d+$/.test(left) || !/^\d+$/.test(right)) {
        alert("Error :(");
        return;
    }

    const num1 = Number(left);
    const num2 = Number(right);

    let result;

    if ((operator === "/" || operator === "%") && num2 === 0) {
        alert("It's over 9000!");
        return;
    }

    switch (operator) {

        case "+":
            result = num1 + num2;
            break;

        case "-":
            result = num1 - num2;
            break;

        case "*":
            result = num1 * num2;
            break;

        case "/":
            result = num1 / num2;
            break;

        case "%":
            result = num1 % num2;
            break;
    }

    alert(result);

    console.log(result);

});

setInterval(function() {
    alert("Please, use me...");
}, 30000);
