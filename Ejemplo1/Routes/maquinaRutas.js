const express = require('express');
const router = express.Router();

const maquina = require('../maquina.json');

router.get("/nombre",f_nombre);

function f_nombre(req, res) {

    res.json({"nombre": maquina.nombre});

}

router.get("/inventario",f_inventario)
function f_inventario(req, res) {
    res.json({"inventario": maquina.inventario});
}

router.get("/metodosPago",f_metodosPago)
function f_metodosPago(req, res) {

    res.json({"metodosPago":maquina.pago.metodosPago});

}

router.get("/pagos", f_pagos)

function f_pagos(req, res) {

    let pago = maquina.pago.metodosPago;
    let pagosH = [];
    for(let p in pago){

        let metodo = Object.values(pago[p])[0];

        if (metodo.habilitado){
            pagosH.push(pago[p]);
        }
    }
    res.json({"pagos": pagosH});
}


router.get("/monedas", f_monedas)
function f_monedas(req, res) {

    let monedas = maquina.pago.metodosPago[0].efectivo.monedasAceptadas;
    res.json({"monedas": monedas});
}

router.post("/inventario", f_nuevoProducto)
function f_nuevoProducto(req, res) {
  let nuevoProducto = req.body;
  console.log(nuevoProducto);
  maquina.inventario.push(nuevoProducto);
  res.status(200).json({"mensaje": "Producto añadido"});

}

router.patch("/pagos/:modoPago", f_modificarHabilitado)

function f_modificarHabilitado(req, res) {

    let modificarPago = req.params.modoPago;
    let habilitadoS = req.body.habilitado;

    console.log(modificarPago + ": " + habilitadoS);

    let metodo = maquina.pago.metodosPago.find(p => p[modificarPago]);

    metodo[modificarPago].habilitado = habilitadoS;

    res.status(200).json({"mensaje": "Pago modificado"});
}

router.delete("/inventario/",f_eliminarProducto)
function f_eliminarProducto(req, res) {

    let codigo = req.body.codigo;

    for(let i in maquina.inventario){
       if(maquina.inventario[i].producto.codigo === codigo){
           maquina.inventario.splice(i, 1);
            console.log(maquina.inventario[i])
       }

    }
    res.status(200).json({"mensaje": "Eliminado"});
}

module.exports = router;