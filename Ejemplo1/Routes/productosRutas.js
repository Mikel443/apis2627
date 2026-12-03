const express = require('express');
const router = express.Router();

router.get('/', f_todosProductos);

function f_todosProductos(req, res) {
    console.log("---Productos---");
    console.log(req.query);
    res.status(400).json({"mensaje":" Se estan devolviendo todos los productos","query":req.query});

}

router.get('/:nombre', f_datosProductos);
function f_datosProductos(req, res) {
    console.log("---Datos---");
    console.log(req.params);
}

router.post('/', f_nuevoProductos);
function f_nuevoProductos(req, res) {
    console.log("---NuevoProductos---");
    console.log(req.body);

}

router.get('/', f_todosPedidos);
function f_todosPedidos(req, res) {
    console.log("---Pedidos---");
    //console.log(req);
    //console.log(res);
}

module.exports = router;
