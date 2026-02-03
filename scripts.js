function display(value) {
    var screen = document.getElementById("result");
    screen.value += value;
}

function calculate() {
    var screen = document.getElementById("result");

    try {
        screen.value = eval(screen.value);
    } catch (error) {
        screen.value = "Error";
    }
}

function clearScreen() {
    document.getElementById("result").value = "";
}
