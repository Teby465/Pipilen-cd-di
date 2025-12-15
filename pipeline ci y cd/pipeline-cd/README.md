# Pipeline de CI/CD Completo

Este pipeline implementa un flujo completo de Integración y Entrega Continua que cumple con los siguientes requisitos:

## 🚀 Características del Pipeline

### CI (Integración Continua)
- ✅ **Pruebas automáticas** al hacer push
- ✅ **Construcción de imágenes Docker**
- 🔍 Linting y validación de código
- 🧪 Pruebas unitarias e integración

### CD (Entrega Continua)
- 🌐 **Despliegue de frontend en Vercel**
- 🚂 **Despliegue de backend en Railway**
- ☁️ Soporte para AWS ECS (opcional)
- 🔵🟢 **Estrategia Blue/Green deployment**

## 🛠️ Configuración

### 1. Variables de Entorno
Copia `.env.example` a `.env` y configura:

```bash
cp .env.example .env
```

### 2. Secretos de GitHub
Configura estos secretos en tu repositorio:

- `RAILWAY_TOKEN`: Token de Railway CLI
- `VERCEL_TOKEN`: Token de Vercel
- `VERCEL_ORG_ID`: ID de organización Vercel
- `VERCEL_PROJECT_ID`: ID del proyecto Vercel
- `AWS_ACCESS_KEY_ID`: (Opcional) Para AWS
- `AWS_SECRET_ACCESS_KEY`: (Opcional) Para AWS

## 📜 Uso

### Ejecución Local

```bash
# CI: Pruebas y construcción
./pipeline-ci/build-and-test.sh

# CD: Despliegue
./pipeline-cd/deploy.sh production
```

### Flujo Automático
El pipeline se ejecuta automáticamente en:
- Push a `main` o `develop`
- Pull requests a `main`

## 🔄 Estrategia Blue/Green

1. **Blue** (Actual): Versión en producción
2. **Green** (Nueva): Nueva versión desplegada
3. **Health Check**: Verificación de la nueva versión
4. **Switch**: Cambio de tráfico si todo está bien
5. **Cleanup**: Limpieza de la versión anterior

## 📊 Monitoreo

El pipeline incluye:
- Health checks automáticos
- Rollback en caso de fallo
- Logs detallados de cada fase
- Notificaciones de estado