const sql = require('../config/db');

exports.getAll = (req, res) => {
    sql.query('SELECT * FROM clientes', (err, results) => {
        if (err) {
            res.status(500).send({
                message: err.message || "Some error occurred while retrieving clients."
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

    const cliente = {
        nombre: req.body.nombre,
        telefono: req.body.telefono,
        email: req.body.email
    };

    sql.query('INSERT INTO clientes SET ?', cliente, (err, resDb) => {
        if (err) {
            res.status(500).send({
                message: err.message || "Some error occurred while creating the Client."
            });
        } else {
            res.send({ id: resDb.insertId, ...cliente });
        }
    });
};
