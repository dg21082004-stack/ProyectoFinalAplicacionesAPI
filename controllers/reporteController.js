const sql = require('../config/db');

exports.getAll = (req, res) => {
    sql.query('SELECT * FROM reportes', (err, results) => {
        if (err) {
            res.status(500).send({
                message: err.message || "Some error occurred while retrieving reports."
            });
        } else {
            res.send(results);
        }
    });
};

exports.create = (req, res) => {
    if (!req.body.descripcion) {
        res.status(400).send({
            message: "Content can not be empty!"
        });
        return;
    }

    const reporte = {
        id_obra: req.body.id_obra,
        descripcion: req.body.descripcion,
        fecha: req.body.fecha
    };

    sql.query('INSERT INTO reportes SET ?', reporte, (err, resDb) => {
        if (err) {
            res.status(500).send({
                message: err.message || "Some error occurred while creating the Report."
            });
        } else {
            res.send({ id: resDb.insertId, ...reporte });
        }
    });
};
