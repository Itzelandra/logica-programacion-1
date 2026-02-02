const numero1 = Number(prompt("Ingresa un numero"));
const numero2 = Number(prompt("Ingresa otro numero"));
const numero3 = Number(prompt("Ingresa un ultimo numero"));

//console.log(numero1, numero2, numero3);

var arraynumeros = [numero1, numero2, numero3]

var max = Math.max(...arraynumeros) 
//console.log(max)
//console.log(numeroMayor)

var min = Math.min(...arraynumeros) 
//console.log(min)

//ordenar de mayor a menor simplificando la funcion
var MayorMenor = [...arraynumeros].sort((a, b) => b - a);
//console.log(MayorMenor)
//console.log(arraynumeros.sort((a, b) => b - a));
//ordenar de menor a mayor simplificando la funcion
var MenorMayor = arraynumeros.sort((a, b) => a - b);
//console.log(MenorMayor);

//const menor = arraynumeros[0];
//const mayor = arraynumeros[2];

var numeroCentro = arraynumeros[1];
//console.log(numeroCentro)

console.log(`El numero mayor es ${max}`);
console.log(`El numero menor es ${min}`);
console.log(`El numero del centro es ${numeroCentro}`);
console.log(`El orden mayor a menor es ${MayorMenor}`)
console.log(`El orden menor a mayorr es ${MenorMayor}`)


if (numero1 === numero2 && numero1 == numero3){
  console.log("Los numeros son iguales");
}else if(numero1 === numero2 || numero1 === numero3 || numero2 === numero3){
  console.log("Dos numeros son iguales");
} else{
  console.log("Todos los numeros son diferentes")
}


