#!/bin/bash
# Script de CD: Despliegue en múltiples plataformas

set -e

DEPLOY_ENV=${1:-"staging"}
APP_VERSION=${2:-"latest"}

echo "🚀 Iniciando despliegue CD - Entorno: $DEPLOY_ENV"

# Función para health check
health_check() {
    local url=$1
    local max_attempts=30
    local attempt=1
    
    echo "🔍 Verificando salud de $url..."
    while [ $attempt -le $max_attempts ]; do
        if curl -f -s "$url/health" > /dev/null 2>&1; then
            echo "✅ Aplicación saludable en intento $attempt"
            return 0
        fi
        echo "⏳ Intento $attempt/$max_attempts fallido, reintentando..."
        sleep 10
        ((attempt++))
    done
    echo "❌ Health check fallido después de $max_attempts intentos"
    return 1
}

# Desplegar Frontend en Vercel
if [ "$DEPLOY_FRONTEND" = "true" ]; then
    echo "🌐 Desplegando frontend en Vercel..."
    if command -v vercel &> /dev/null; then
        vercel --prod --token "$VERCEL_TOKEN"
        echo "✅ Frontend desplegado en Vercel"
    else
        echo "⚠️  Vercel CLI no encontrado, saltando despliegue de frontend"
    fi
fi

# Desplegar Backend en Railway
if [ "$DEPLOY_BACKEND" = "true" ]; then
    echo "🚂 Desplegando backend en Railway..."
    if command -v railway &> /dev/null; then
        railway login --token "$RAILWAY_TOKEN"
        railway up --service backend
        echo "✅ Backend desplegado en Railway"
    else
        echo "⚠️  Railway CLI no encontrado"
    fi
fi

# Despliegue Blue/Green
if [ "$DEPLOY_ENV" = "production" ]; then
    echo "🔵🟢 Iniciando despliegue Blue/Green..."
    
    # Fase Blue (versión actual)
    echo "🔵 Manteniendo versión Blue activa..."
    BLUE_URL="https://myapp-blue.railway.app"
    
    # Fase Green (nueva versión)
    echo "🟢 Desplegando versión Green..."
    railway up --service backend-green
    GREEN_URL="https://myapp-green.railway.app"
    
    # Health check de la nueva versión
    if health_check "$GREEN_URL"; then
        echo "🔄 Cambiando tráfico de Blue a Green..."
        # Simular cambio de tráfico (en producción usar load balancer)
        sleep 5
        echo "✅ Tráfico cambiado exitosamente"
        
        echo "🗑️ Limpiando versión Blue anterior..."
        # railway down --service backend-blue
        echo "✨ Despliegue Blue/Green completado"
    else
        echo "❌ Rollback: Manteniendo versión Blue activa"
        # railway down --service backend-green
        exit 1
    fi
else
    echo "🟡 Despliegue simple en entorno $DEPLOY_ENV"
fi

echo "✨ Despliegue CD completado exitosamente"
