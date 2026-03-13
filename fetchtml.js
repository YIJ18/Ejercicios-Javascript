function descargarUsuarios(cantidad){

    const api = `https://randomuser.me/api/?results=${cantidad}`;

    fetch(api)
        .then(resp => resp.json())
        .then(datos => imprimirHTML(datos.results));

}

function imprimirHTML(datos){

    datos.forEach(usuario => {

        const li = document.createElement("li");

        const { name:{first,last}, picture:{medium}, nat } = usuario;

        li.innerHTML = `
        Nombre: ${first} ${last}
        País: ${nat}
        <img src="${medium}">
        `;

        document.querySelector("#app").appendChild(li);

    });

}

descargarUsuarios(5);