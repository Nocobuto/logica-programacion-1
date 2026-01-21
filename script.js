// Solicitar números al usuario
let num1 = Number(prompt("Ingresa el primer número:"));
let num2 = Number(prompt("Ingresa el segundo número:"));
let num3 = Number(prompt("Ingresa el tercer número:"));

// Guardar los números en un arreglo
let numbers = [num1, num2, num3];

// Validar si todos los números son iguales
if (num1 === num2 && num2 === num3) {
  console.log("Los números son iguales:", numbers.join(", "));
} else {
  // Ordenar de mayor a menor
  let mayorAMenor = [...numbers].sort((a, b) => b - a);
  console.log("Mayor a menor:", mayorAMenor.join(", "));

  // Ordenar de menor a mayor
  let menorAMayor = [...numbers].sort((a, b) => a - b);
  console.log("Menor a mayor:", menorAMayor.join(", "));
}
