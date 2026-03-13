const promesa = new Promise((resolve, reject) => {

    setTimeout(() => {

        console.log("2 segundos después");

        const heroe = {
            id: 2,
            name: "Spiderman"
        };

        resolve(heroe);

    }, 2000);

});

promesa
.then((heroe) => {
    console.log("Then de la promesa", heroe);
})
.catch((error) => {
    console.warn(error);
});