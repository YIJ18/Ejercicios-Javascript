/* Object Literal Enhancement */

const banda = 'Metallica';
const genero = 'Heavy Metal';
const canciones = ['Master of Puppets', 'Seek & Destroy', 'Enter Sandman'];

// Forma antigua
const metallicaViejo = {
    banda: banda,
    genero: genero,
    canciones: canciones
};

console.log(metallicaViejo);

// Forma moderna (Object Literal Enhancement)
const metallica = { banda, genero, canciones };

console.log(metallica);