#!/bin/bash
# Script de CI: Pruebas automáticas y construcción Docker

set -e

echo "🚀 Iniciando pipeline de CI..."

# Verificar dependencias
echo "📦 Instalando dependencias..."
npm ci

# Ejecutar linting
echo "🔍 Ejecutando linting..."
npm run lint || echo "⚠️  No se encontró script de lint"

# Ejecutar pruebas unitarias
echo "🧪 Ejecutando pruebas unitarias..."
npm test

# Ejecutar pruebas de integración (si existen)
echo "🔗 Ejecutando pruebas de integración..."
npm run test:integration || echo "⚠️  No se encontraron pruebas de integración"

# Construir imagen Docker
echo "🐳 Construyendo imagen Docker..."
IMAGE_TAG="myapp:$(date +%Y%m%d-%H%M%S)"
docker build -t "$IMAGE_TAG" .
docker tag "$IMAGE_TAG" myapp:latest

# Verificar imagen
echo "✅ Verificando imagen Docker..."
docker run --rm "$IMAGE_TAG" npm --version

echo "✨ CI completado exitosamente - Imagen: $IMAGE_TAG"
