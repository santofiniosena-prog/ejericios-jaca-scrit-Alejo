

"Ejersicio 1"
//for (let i = 0; i < 11; i++) {
  //console.log("Número: " + i);
//}

"ejersicio 2"
//let suma = 0;                                     // variable acumuladora
//for (let i = 1; i <= 10; i++) {
  //suma += i;                              // o simplemente: suma += i;
  //console.log(`Paso ${i}: suma = ${suma}`);
//}
//console.log("La suma total es:", suma);

"ejersicio 3"
//function tablaMultiplicar(numero) {
  //console.log(`Tabla del ${numero}:`);
  //for (let i = 1; i <= 10; i++) {
    //console.log(`${numero} x ${i} = ${numero * i}`);
  //}
//}

// Llamada a la función
//tablaMultiplicar(5);

"ejericico 4 "
//function contarA(texto) {
  //let contador = 0;                   // Perminte contar cuantas veces esta la a en el texto 
    //for (let i = 0; i < texto.length; i++) {
    //let letra = texto[i];

    //if (letra === 'a' || letra === 'A') {
   //   contador++; 
    //}
//  }

  //console.log(`El texto tiene ${contador} letras 'a'.`);
//}
//contarA("UrubeParacoHpt");

"ejercicio 5 "
//function factorial(n){
  //  let resultado =1;
//for (let i = 1; i <= n; i++) {
    //Resultado = resultado *i
//}
//console.log("elfactor de"+{n}+"es"+(resultado));
//}
//factorial(5)

"ejericio 6"
//function filtrarPares(numeros) {
  //let pares = [];

  //for (let i = 0; i < numeros.length; i++) {
    //if (numeros[i] % 2 === 0) {
      //pares.push(numeros[i]); 
    //}
  //}

  //return pares;
//}

// Ejemplo de uso:
//let lista = [1, 2, 3, 4, 5, 6, 7, 8];
//let resultado = filtrarPares(lista);

//console.log("Números pares:", resultado);

"ejercicio 7"
//function sumaDeCuadrados(N) {
  //let suma = 0;

  //for (let i = 1; i <= N; i++) {
    //suma += i * i; // o suma += i ** 2;
  //}

  //console.log(`La suma de los cuadrados de los primeros ${N} números es: ${suma}`);
//}

// Ejemplo de uso:
//sumaDeCuadrados(4);

"ejericios 8"
//function potencia(base, exponente) {
  //let resultado = 1;

  //for (let i = 1; i <= exponente; i++) {
    //resultado = resultado * base;
  //}

  //console.log(`${base} elevado a ${exponente} es: ${resultado}`);
//}

// Ejemplo de uso:
//potencia(2, 4); // 2^4 = 16

"ejericio 9"
//function fibonacci(N) {
  //let serie = [];

  //if (N >= 1) serie.push(0);
  //if (N >= 2) serie.push(1);

  //for (let i = 2; i < N; i++) {
    //let siguiente = serie[i - 1] + serie[i - 2];
    //serie.push(siguiente);
  //}

  //return serie;
//}

// Ejemplo de uso:
//console.log(fibonacci(10));

"ejericio 10"
function tablaMultiplicarTotal(numero) {
  let total = 0;

  console.log(`Tabla de multiplicar del ${numero}:`);
  for (let i = 1; i <= 10; i++) {
    let resultado = numero * i;
    console.log(`${numero} x ${i} = ${resultado}`);
    total += resultado;
  }

  console.log(`\nEl total de la tabla del ${numero} es: ${total}`);
}

// Ejemplo de uso:
tablaMultiplicarTotal(5);

