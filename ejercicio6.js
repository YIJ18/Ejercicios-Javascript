console.log("Separar cadena de texto");

// Separar cadena
let cadena = "Hola mundo JavaScript";
cadena = cadena.split(" ");
console.log(cadena);


// replace()
console.log("Ejemplo replace()");
let texto = "Me gusta JavaScript";
let nuevoTexto = texto.replace("JavaScript", "Python");
console.log(nuevoTexto);


// includes()
console.log("Ejemplo includes()");
let lenguaje = "JavaScript";
console.log(lenguaje.includes("Java")); // true


// repeat()
console.log("Ejemplo repeat()");
let saludo = "Hola ";
console.log(saludo.repeat(3));


// Number()
console.log("Ejemplo Number()");
let numero1 = Number("123");
console.log(numero1);


// Comparación Number vs parseInt vs parseFloat
console.log("Comparación de conversiones");

let valor = "123.45px";

console.log(Number(valor));      // NaN
console.log(parseInt(valor));    // 123
console.log(parseFloat(valor));  // 123.45


// toFixed()
console.log("Ejemplo toFixed()");
let precio = 10.4567;
console.log(precio.toFixed(2)); // 10.46


// String()
console.log("Ejemplo String()");
let edad = 25;
let edadTexto = String(edad);
console.log(edadTexto);


// Date()
console.log("Ejemplo Date()");
let fechaActual = new Date();
console.log(fechaActual);