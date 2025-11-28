const Empleado = require('../config/db');

exports.getAll = (req, res) => {
    Empleado.query('SELECT * FROM empleados', (err, results) => {
        if (err) {
            res.status(500).send({
                message: err.message || "Some error occurred while retrieving employees."
            });
        } else {
            res.send(results);
        }
    });
};

exports.create = (req, res) => {
    if (!req.body.nombre) {
        res.status(400).send({
            message: "Content can not be empty!"
        });
        return;
    }

    const empleado = {
        nombre: req.body.nombre,
        puesto: req.body.puesto,
        telefono: req.body.telefono,
        email: req.body.email
    };

    Empleado.query('INSERT INTO empleados SET ?', empleado, (err, resDb) => {
        if (err) {
            res.status(500).send({
                message: err.message || "Some error occurred while creating the Employee."
            });
        } else {
            res.send({ id: resDb.insertId, ...empleado });
        }
    });
};
