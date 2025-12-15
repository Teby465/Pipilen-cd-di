// Cargar variables de entorno
require('dotenv').config();

const express = require('express');
const config = require('./config');
const app = express();

app.use(express.json());

// Middleware para validar API key en producción
const validateApiKey = (req, res, next) => {
  if (config.nodeEnv === 'production' && !config.apiKey) {
    return res.status(500).json({ error: 'API_KEY not configured' });
  }
  next();
};

app.get('/', validateApiKey, (req, res) => {
  res.json({ 
    message: 'Pipeline CI/CD funcionando!', 
    version: '1.0.0',
    environment: config.nodeEnv,
    timestamp: new Date().toISOString()
  });
});

app.get('/health', (req, res) => {
  res.json({ status: 'OK', uptime: process.uptime() });
});

app.post('/api/test', (req, res) => {
  const { name } = req.body;
  res.json({ message: `Hola ${name || 'Usuario'}!` });
});

if (require.main === module) {
  app.listen(config.port, () => {
    console.log(`Servidor ejecutándose en puerto ${config.port}`);
    console.log(`Entorno: ${config.nodeEnv}`);
  });
}

module.exports = app;