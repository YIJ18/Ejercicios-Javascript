const persona = {
    nombre: "Antonio",
    aPaterno: "Cardeña",
    edad: 40,
    trabaja: true,
    libros: ["Batallas en el desierto", "Azteca"],

    domicilio: {
        calle: "Calle",
        numeroExterior: 50,
        numeroInterior: "205 B",
        municipio: "municipio"
    }
};

console.log(persona);

// Es importante revisar el prototipo del objeto que se crea.
// Lo puedes ver expandiendo el objeto en la consola del navegador.

console.log(persona.edad);

console.log(persona["domicilio"]["numeroExterior"]);

console.log(persona.domicilio.numeroExterior);