function descargarUsuarios(cantidad){

    const api = `https://randomuser.me/api/?results=${cantidad}`;

    fetch(api)
        .then(respuesta => respuesta.json())
        .then(datos => console.log(datos.results));

}

descargarUsuarios(5);