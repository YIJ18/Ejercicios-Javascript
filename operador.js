const activo = true;

let mensaje = (activo) ? "Activo" : "Inactivo";

console.log(mensaje);

// forma corta
mensaje = activo && "Activo";

console.log(mensaje);