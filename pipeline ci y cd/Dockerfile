# Multi-stage build para optimizar tamaño
FROM node:18-alpine AS builder

WORKDIR /app

# Copiar archivos de dependencias
COPY package*.json ./

# Instalar todas las dependencias (incluidas dev)
RUN npm ci

# Copiar código fuente
COPY . .

# Ejecutar pruebas y build
RUN npm test && npm run build

# Etapa de producción
FROM node:18-alpine AS production

# Crear usuario no-root por seguridad
RUN addgroup -g 1001 -S nodejs && \
    adduser -S nextjs -u 1001

WORKDIR /app

# Copiar solo archivos necesarios para producción
COPY package*.json ./
RUN npm ci --only=production && npm cache clean --force

# Copiar código desde builder
COPY --from=builder --chown=nextjs:nodejs /app/src ./src

# Cambiar a usuario no-root
USER nextjs

EXPOSE 3000

# Health check
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD node -e "require('http').get('http://localhost:3000/health', (res) => { process.exit(res.statusCode === 200 ? 0 : 1) })"

CMD ["npm", "start"]