const express = require('express');
const app = express();

app.use(express.json());

const authRoutes = require('./routes/auth');
const peliculasRoutes = require('./routes/peliculas');

app.get('/', (req, res) => {
  res.json({ mensaje: 'API de Películas funcionando ✅' });
});

app.use('/api/auth', authRoutes);
app.use('/api/peliculas', peliculasRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en puerto ${PORT}`);
});
