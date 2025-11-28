const sql = require('../config/db');

exports.getAll = (req, res) => {
    sql.query('SELECT * FROM obras', (err, results) => {
        if (err) {
            res.status(500).send({
                message: err.message || "Some error occurred while retrieving projects."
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

    const obra = {
        nombre: req.body.nombre,
        ubicacion: req.body.ubicacion,
        fecha_inicio: req.body.fecha_inicio,
        id_cliente: req.body.id_cliente
    };

    sql.query('INSERT INTO obras SET ?', obra, (err, resDb) => {
        if (err) {
            res.status(500).send({
                message: err.message || "Some error occurred while creating the Project."
            });
        } else {
            res.send({ id: resDb.insertId, ...obra });
        }
    });
};
