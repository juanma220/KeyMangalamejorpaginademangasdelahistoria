const productos = require("../productos");

const obtenerProductos = (solicitud, respuesta) => {
    respuesta.json(productos);
};

module.exports = {
    obtenerProductos
};