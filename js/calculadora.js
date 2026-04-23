function suma(a, b) {
    let resultado = a + b;
    return resultado;
}

function resta(a, b) {
    let resultado = a - b;
    return resultado;
}

function multiplicacion(a, b) {
    let resultado = a * b;
    return resultado;
}

function division(a, b) {
    if (b === 0) {
        return "Error: No se puede dividir por cero";
    }
    let resultado = a / b;
    return resultado;
}

function calculadora(a, b, operacion) {
    switch (operacion) {
        case "suma":
            return suma(a, b);
        case "resta":
            return resta(a, b);
        case "multiplicacion":
            return multiplicacion(a, b);
        case "division":
            return division(a, b);
        default:
            return "Operacion no valida";
    }
}

console.log("Suma: " + suma(10, 20));
console.log("Resta: " + resta(20, 10));
console.log("Multiplicacion: " + multiplicacion(10, 20));
console.log("Division: " + division(20, 10));
console.log("Calculadora: " + calculadora(10, 20, "suma"));

