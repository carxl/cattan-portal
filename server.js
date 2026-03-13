const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'portal-cattan-v9 (1).html'));
});

app.listen(PORT, () => {
  console.log(`Grupo Cattan Portal corriendo en puerto ${PORT}`);
});
