const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

app.get('/', (req, res) => {
    res.json({ message: 'Welcome to Ggroup API.' });
});

// Import routes
const empleadoRoutes = require('./routes/empleadoRoutes');
const obraRoutes = require('./routes/obraRoutes');
const clienteRoutes = require('./routes/clienteRoutes');
const materialRoutes = require('./routes/materialRoutes');
const reporteRoutes = require('./routes/reporteRoutes');

// Use routes
app.use('/api/empleados', empleadoRoutes);
app.use('/api/obras', obraRoutes);
app.use('/api/clientes', clienteRoutes);
app.use('/api/materiales', materialRoutes);
app.use('/api/reportes', reporteRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}.`);
});
