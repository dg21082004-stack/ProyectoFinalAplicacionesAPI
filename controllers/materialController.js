const sql = require('../config/db');

exports.getAll = (req, res) => {
    sql.query('SELECT * FROM materiales', (err, results) => {
        if (err) {
            res.status(500).send({
                message: err.message || "Some error occurred while retrieving materials."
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

    const material = {
        nombre: req.body.nombre,
        unidad: req.body.unidad,
        precio_unitario: req.body.precio_unitario
    };

    sql.query('INSERT INTO materiales SET ?', material, (err, resDb) => {
        if (err) {
            res.status(500).send({
                message: err.message || "Some error occurred while creating the Material."
            });
        } else {
            res.send({ id: resDb.insertId, ...material });
        }
    });
};
