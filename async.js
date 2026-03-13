const getImagen = async () => {

    try {

        const apiKey = "5wzYc6SmSFd5aSYqz4YJFVTNS8EbRFpT";

        const resp = await fetch(`https://api.giphy.com/v1/gifs/random?api_key=${apiKey}`);

        const { data } = await resp.json();

        const { url } = data.images.original;

        const img = document.createElement("img");

        img.src = url;

        document.body.append(img);

    } catch(error){

        console.error(error);

    }

}

getImagen();