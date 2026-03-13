const nombre = 'Antonio';
const trabajo = 'Académico TC';

console.log('Nombre: ' + nombre + ', Trabajo: ' + trabajo);

console.log(`Nombre: ${nombre}, Trabajo: ${trabajo}`);

const contenedorTexto = document.querySelector('#mensaje');

let lista = '<ul>' +
        '<li>Nombre: ' + nombre + '</li>' +
        '<li>Trabajo: ' + trabajo + '</li>' +
        '</ul>';

if (contenedorTexto) {
    contenedorTexto.innerHTML = lista;
}

let lista2 = `<ul>
        <li>Nombre: ${nombre}</li>
        <li>Trabajo: ${trabajo}</li>
        <li>Sueldo mensual: ${1200 * 30}</li>
        </ul>`;

// Template Strings con funciones
function getSaludo(nombre){
    return "Hola Mundo " + nombre;
}

console.log(`Este es un texto: ${ getSaludo(nombre) }`);

// function declaration
function saludar(){
    console.log('Hola');
}

saludar();

// function expression
const hola = function(){
    console.log("Hola a todos");
};

hola();

// Parámetros de funciones
function saludarPersona(nombre, trabajo = 'No sabemos'){
    console.log('Hola ' + nombre + ' trabaja como ' + trabajo);
}

saludarPersona('Antonio', 'Académico de TC');

// Función suma
const suma = function (a = 0, b = 0){
    return a + b;
}

console.log(suma());
console.log(suma(20,10));
console.log(suma(100,150));

// IIFE funciones autoejecutadas
(function(){
    console.log("Me invoco automáticamente");
})();

(function(lenguaje){
    console.log("Me invoco automáticamente y estoy trabajando con: " + lenguaje);
})('JavaScript');

// Métodos dentro de objetos
const musica = {
    reproducir: function(cancion){
        console.log('Reproduciendo la canción: ' + cancion);
    },
    pausar: function(){
        console.log('Pausa...');
    }
};

musica.reproducir('Just Feel Better');
musica.reproducir('Despacito');
musica.reproducir('Fuel');

musica.borrar = function(id){
    console.log('Borramos canción con id: ' + id);
};

musica.borrar(2);

// Arrow function
const sumaArrow = (a = 0, b = 0) => a + b;

console.log(sumaArrow(10,20));

const multiplicarPorDiez = a => a * 10;

let total = multiplicarPorDiez(2);

console.log(total);

// Función viajando
let viajando = function(destino){
    return 'Viajando a la ciudad de ' + destino;
}

let viaje;

viaje = viajando('Londres');
console.log(viaje);

viaje = viajando('Paris');
console.log(viaje);

// Arrow function versión
let viajandoArrow = destino => 'Viajando a la ciudad de ' + destino;

console.log(viajandoArrow('Madrid'));

// Función que retorna objeto
function getUsuarioActivo(nombre){
    return {
        uid: "ABC123",
        username: nombre
    };
}

const usuarioActivo = getUsuarioActivo("Antonio");
console.log(usuarioActivo);

// Versión arrow function
const getUsuarioActivoArrow = nombre => ({
    uid: "ABC123",
    username: nombre
});

console.log(getUsuarioActivoArrow("Carlos"));

// Object literal
const persona = {
    nombre: 'Antonio',
    edad: 47,
    anioNacimiento: function(){
        return new Date().getFullYear() - this.edad;
    }
};

console.log(persona);
console.log(persona.anioNacimiento());

// Object constructor
function Tarea(nombre, urgencia){
    this.nombre = nombre;
    this.urgencia = urgencia;    
}

const tarea1 = new Tarea('Aprender Ionic', 'Urgente');
const tarea2 = new Tarea('Preparar café', 'Media');

console.log(tarea1);
console.log(tarea2);

// Clases
class TareaClase{
    constructor(nombre, urgencia){
        this.nombre = nombre;
        this.urgencia = urgencia;
    }
}

const tarea3 = new TareaClase('Estudiar JavaScript', 'Alta');
console.log(tarea3);

// Scope
var musicaGenero = 'Rock';

if(musicaGenero){
    musicaGenero = 'Grunge';
    console.log('Dentro del if ' + musicaGenero);
}

console.log('Fuera del if ' + musicaGenero);

// Object destructuring
const cliente = {
    nombre: 'Mariana',
    tipo: 'Premium',
    datos: {
        ubicacion:{
            ciudad: 'México',
            pais: 'México'
        },
        cuenta:{
            desde: '11-04-2020',
            saldo: 5000
        }
    },
    gustos: {
        deportes: ['Bicicleta', 'Gym', 'Baile']
    }
};

console.log(cliente);

// Forma antigua
const nombreCliente = cliente.nombre;
const tipoCliente = cliente.tipo;

console.log(nombreCliente, tipoCliente);

// Destructuring
const {nombre: nombreCliente2, tipo} = cliente;
const {datos: {ubicacion}} = cliente;

console.log(nombreCliente2);
console.log(ubicacion);

// Obtener saldo
const {datos: {cuenta: {saldo}}} = cliente;

console.log(saldo);

// Obtener deportes
const {gustos: {deportes}} = cliente;

console.log(deportes);

// Ejemplo destructuring con funciones
const persona2 = {
    nombre: "Antonio",
    edad: 47,
    clave: "12345"
};

const retornaPersona = ({clave, edad}) => {
    return {
        nombreClave: clave,
        anios: edad
    }
};

const {nombreClave, anios} = retornaPersona(persona2);

console.log(nombreClave, anios);