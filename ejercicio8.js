// Verificar si es un arreglo
const meses = ["Enero", "Febrero", "Marzo"];
console.log(Array.isArray(meses));


// push()  (agrega al final)
let numeros = [1,2,3];
numeros.push(4);
console.log(numeros);


// unshift() (agrega al inicio)
numeros.unshift(0);
console.log(numeros);


// pop() (elimina el último)
numeros.pop();
console.log(numeros);


// shift() (elimina el primero)
numeros.shift();
console.log(numeros);


// splice() (agregar o eliminar elementos)
let frutas = ["manzana","pera","uva"];
frutas.splice(1,1); // elimina "pera"
console.log(frutas);


// reverse() (invierte el arreglo)
let letras = ["a","b","c","d"];
letras.reverse();
console.log(letras);


// sort() (ordena)
let numeros2 = [5,3,8,1];
numeros2.sort();
console.log(numeros2);


// map() (crear nuevo arreglo transformando cada elemento)
const arreglo = [1,2,3,4];
const arregloMap = arreglo.map(function(num){
    return num * 2;
});
console.log(arregloMap);


// Ejemplo de referencia (problema de referencia en arreglos)
const arregloOriginal = [1,2,3,4];
let arreglo2 = arregloOriginal;

arreglo2.push(5);

console.log(arregloOriginal);
console.log(arreglo2);


// Forma correcta usando spread operator
const arreglo3 = [...arregloOriginal, 6];
console.log(arreglo3);