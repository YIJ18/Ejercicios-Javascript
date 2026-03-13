// map()

const carrito = [
    { nombre: "Monitor 20 pulgadas", precio: 500 },
    { nombre: "Televisión 50 pulgadas", precio: 700 },
    { nombre: "Tablet", precio: 300 },
    { nombre: "Audifonos", precio: 200 },
    { nombre: "Teclado", precio: 50 },
    { nombre: "Celular", precio: 500 }
];

// obtener solo los nombres
const nombres = carrito.map(producto => producto.nombre);

console.log(nombres);

// obtener solo los precios
const precios = carrito.map(producto => producto.precio);

console.log(precios);