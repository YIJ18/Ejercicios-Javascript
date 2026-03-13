// Arreglo de lenguajes
let lenguajes = ["HTML5", "JS", "PHP"];
console.log(typeof lenguajes); 

// Declaración de un objeto
let persona = {
    nombre: "Antonio",
    aPaterno: "Cardeña"
};
console.log(typeof persona);

// Fecha
let fecha = new Date();
console.log(typeof fecha);

// Arreglo de números
const numeros = [1,2,3,4,5];
console.log(numeros);
console.table(numeros);

// Arreglo con constructor
const meses = new Array("Enero", "Febrero", "Marzo");
console.log(meses);

console.log(meses[1]);   // acceder a un elemento
console.log(meses.length); // tamaño del arreglo