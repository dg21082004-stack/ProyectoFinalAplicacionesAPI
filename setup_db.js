const mysql = require('mysql2');
const fs = require('fs');
const path = require('path');

const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'root',
    multipleStatements: true
});

connection.connect(err => {
    if (err) {
        console.error('Error connecting to MySQL:', err);
        process.exit(1);
    }
    console.log('Connected to MySQL.');

    const sqlPath = path.join(__dirname, '../database.sql');
    const sql = fs.readFileSync(sqlPath, 'utf8');

    connection.query(sql, (err, result) => {
        if (err) {
            console.error('Error executing SQL script:', err);
            process.exit(1);
        }
        console.log('Database and tables created successfully.');
        console.log('Sample data inserted.');
        connection.end();
    });
});
