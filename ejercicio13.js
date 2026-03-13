// Desestructuración de arreglos

const personajes = ["C3PO", "R2D2", "Han Solo"];

// Guardar el primer elemento
const [C3PO] = personajes;

// Guardar el segundo elemento
const [, per2] = personajes;

// Guardar el tercer elemento
const [, , per3] = personajes;

console.log(C3PO);
console.log(per2);
console.log(per3);


// Función que retorna un arreglo
const retornaArreglo = () => {
    return ["ABC", 123];
};

const [letras, numeros] = retornaArreglo();

console.log(letras, numeros);


// Función que regresa un arreglo con una función
const useState = (valor) => {
    return [valor, () => { console.log("Hola Mundo"); }];
};

const arr = useState("Antonio");
console.log(arr);


// Resultado del ejercicio
const [nombre, setNombre] = useState("Antonio");

console.log(nombre);

setNombre();