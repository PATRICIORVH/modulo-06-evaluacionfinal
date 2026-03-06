const express = require('express');
const path = require('path');
const { promises: fs } = require('fs');

const app = express();
const PORT = 3000;

const DATA_FILE = path.join(__dirname, 'data', 'mascotas.json');

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// función para leer mascotas
async function leerMascotas() {
  const data = await fs.readFile(DATA_FILE, 'utf-8');
  return JSON.parse(data);
}

// función para guardar mascotas
async function guardarMascotas(mascotas) {
  await fs.writeFile(DATA_FILE, JSON.stringify(mascotas, null, 2));
}

// ruta principal
app.get('/', (req, res) => {
  res.send('Servidor de registro de mascotas funcionando');
});

// GET /mascotas
app.get('/mascotas', async (req, res) => {

  try {

    const mascotas = await leerMascotas();

    const { nombre, rut } = req.query;

    // buscar por nombre
    if (nombre) {
      const mascota = mascotas.find(m => m.nombre === nombre);

      if (!mascota) {
        return res.status(404).json({ error: 'Mascota no encontrada' });
      }

      return res.status(200).json(mascota);
    }

    // buscar por rut
    if (rut) {
      const resultado = mascotas.filter(m => m.rut === rut);

      return res.status(200).json(resultado);
    }

    // retornar todas las mascotas
    res.status(200).json(mascotas);

  } catch (error) {

    res.status(500).json({ error: 'Error al leer mascotas' });

  }

});

// POST /mascotas
app.post('/mascotas', async (req, res) => {

  try {

    const { nombre, rut } = req.body;

    if (!nombre || !rut) {
      return res.status(400).json({ error: 'Datos incompletos' });
    }

    const mascotas = await leerMascotas();

    const nuevaMascota = {
      nombre,
      rut
    };

    mascotas.push(nuevaMascota);

    await guardarMascotas(mascotas);

    res.status(201).json(nuevaMascota);

  } catch (error) {

    res.status(500).json({ error: 'Error al registrar mascota' });

  }

});

// DELETE /mascotas
app.delete('/mascotas', async (req, res) => {

  try {

    const { nombre, rut } = req.query;

    let mascotas = await leerMascotas();

    // eliminar por nombre
    if (nombre) {

      const nuevasMascotas = mascotas.filter(m => m.nombre !== nombre);

      if (nuevasMascotas.length === mascotas.length) {
        return res.status(404).json({ error: 'Mascota no encontrada' });
      }

      await guardarMascotas(nuevasMascotas);

      return res.status(200).json({ mensaje: 'Mascota eliminada' });

    }

    // eliminar por rut
    if (rut) {

      const nuevasMascotas = mascotas.filter(m => m.rut !== rut);

      await guardarMascotas(nuevasMascotas);

      return res.status(200).json({ mensaje: 'Mascotas eliminadas para ese rut' });

    }

    res.status(400).json({ error: 'Debe enviar nombre o rut' });

  } catch (error) {

    res.status(500).json({ error: 'Error al eliminar mascota' });

  }

});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});