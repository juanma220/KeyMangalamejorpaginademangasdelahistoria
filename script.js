const contenedor = document.querySelector("#productos");

fetch("/productos")
    .then(respuesta => respuesta.json())
    .then(datos => {

        datos.forEach(producto => {
            contenedor.innerHTML += `
                <article>
                    <img src="${producto.imagen}" alt="${producto.nombre}">
                    <h3>${producto.nombre}</h3>
                    <p>Precio: $${producto.precio}</p>
                    <a href="/productos/${producto.id}">Ver producto</a>
                </article>
            `;
        });

    });