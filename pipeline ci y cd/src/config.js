// Configuración centralizada con validación de variables de entorno
const config = {
  // Configuración básica
  port: process.env.PORT || 3000,
  nodeEnv: process.env.NODE_ENV || 'development',
  
  // Seguridad
  apiKey: process.env.API_KEY,
  jwtSecret: process.env.JWT_SECRET,
  
  // Base de datos
  databaseUrl: process.env.DATABASE_URL,
  
  // Servicios externos
  sentryDsn: process.env.SENTRY_DSN,
  
  // Validación de variables críticas en producción
  validate() {
    if (this.nodeEnv === 'production') {
      const required = ['API_KEY', 'JWT_SECRET'];
      const missing = required.filter(key => !process.env[key]);
      
      if (missing.length > 0) {
        throw new Error(`Missing required environment variables: ${missing.join(', ')}`);
      }
    }
  }
};

// Validar configuración al cargar
config.validate();

module.exports = config;