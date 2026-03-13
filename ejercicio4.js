console.log("Variables con let");

// Declaración con let
let nombre;
console.log(nombre);

nombre = "Antonio";
console.log(nombre);

// Mostrar que con var puedes declarar la misma variable varias veces
var nombre1 = "Antonio";
var nombre1 = "Juan";
console.log(nombre);

// Con let no se puede declarar dos veces la misma variable
//let nombre2 = "Michelle";
//let nombre2 = "Rosa";
// console.log(nombre);

// Lo que sí se permite
let nombre3 = "Michelle";
nombre3 = "Rosa";
console.log(nombre3);

// Reutilizar la misma variable