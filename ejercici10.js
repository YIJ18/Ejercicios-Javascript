// El objeto pasa la referencia y no crea un nuevo objeto
const persona2 = persona;

persona2.nombre = "Juan";

console.log(persona);
console.log(persona2);


// Forma correcta usando Spread Operator (clonar objeto)
const persona3 = { ...persona }; // Se genera un clon del objeto

persona3.nombre = "Pedro";

console.log(persona);
console.log(persona3);