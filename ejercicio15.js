// Buscar una persona específica con find()

const personas = [
    { nombre: "Antonio", edad: 41 },
    { nombre: "Alexei", edad: 20 },
    { nombre: "Elena", edad: 19 },
    { nombre: "Mariana", edad: 21, aprendiendo: "Ionic" },
    { nombre: "Alan", edad: 22 }
];

// Buscar a Mariana
const mariana = personas.find(persona => persona.nombre === "Mariana");

console.log(mariana);

// Obtener la propiedad "aprendiendo"
let { aprendiendo } = mariana;

console.log(aprendiendo);