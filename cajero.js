const prompt = require(`prompt-sync`)();
/*
let nombre = prompt("Cual es tu nombre: ");
console.log(`Hola ${nombre}`); */



let resultado;
let activo = true;

while (activo) {
  let numero1 = Number(prompt("Primer número: "));
  let operacion = prompt("+,-,*,/: ");
  let numero2 = Number(prompt("Segundo número: "));

  switch (operacion) {
    case "+":
      resultado = `El resultado de la suma es: ${numero1 + numero2}`;
      break;
    case "-":
      resultado = `El resultado de la resta es: ${numero1 - numero2}`;
      break;

    case "*":
      resultado = `El resultado de la multiplicación es: ${numero1 * numero2}`;
      break;

    case "/":
      if (numero2 === 0) {
        console.log(`Error: No se puede dividir entre cero`);
        continue;
      }
      resultado = `El resultado de la división es: ${numero1 / numero2}`;
      break;

    default:
      resultado = "Operación no valida";
      break;
  }

  console.log(resultado);
  let continuar = prompt("Deseas continuar? (S/N): ");//N

  if (continuar.toLocaleLowerCase() === "n") {
    activo = false;
  }
}
