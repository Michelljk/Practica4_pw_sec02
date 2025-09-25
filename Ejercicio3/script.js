console.log("\n--- Ejercicio 3 ---");

console.log("--- Tarea 1: Ordenar un array de números ---");

function ordenar(arr) {
    const nuevoArray = [...arr];
    for (let i = 0; i < nuevoArray.length; i++) {
        for (let j = 0; j < nuevoArray.length - 1 - i; j++) {
            if (nuevoArray[j] > nuevoArray[j + 1]) {
                let temporal = nuevoArray[j];
                nuevoArray[j] = nuevoArray[j + 1];
                nuevoArray[j + 1] = temporal;
            }
        }
    }
    return nuevoArray;
}
console.log("Array ordenado:", ordenar([14, 23, 99, 874, 93, 12]));

console.log("\n--- Tarea 2: Verificar si un número es par ---");

function esPar(numero) {
    return numero % 2 === 0;
}
console.log("¿El número 7 es par?", esPar(7));
console.log("¿El número 8 es par?", esPar(8));

console.log("\n--- Tarea 3: Calcular días de crecimiento de una planta ---");

function calcularDiasCrecimiento(velocidadCrecimiento, velocidadDecrecimiento, alturaDeseada) {
    let altura = 0;
    let dias = 0;
    while (altura < alturaDeseada) {
        dias++;
        altura += velocidadCrecimiento;
        if (altura >= alturaDeseada) {
            return dias;
        }
        altura -= velocidadDecrecimiento;
    }
    return dias;
}
console.log("Días necesarios para crecer (10, 5, 50):", calcularDiasCrecimiento(10, 5, 50));