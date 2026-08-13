function multiply() {

    let a = Number(document.getElementById("num1").value);
    let b = Number(document.getElementById("num2").value);

    document.getElementById("result").innerHTML =
        "Multiplication = " + (a * b);
}


function divide() {

    let a = Number(document.getElementById("num1").value);
    let b = Number(document.getElementById("num2").value);

    if (b == 0) {
        document.getElementById("result").innerHTML =
            "Cannot divide by zero";
    }
    else {
        document.getElementById("result").innerHTML =
            "Division = " + (a / b);
    }
}