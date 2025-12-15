# Pipeline CI/CD Demo

Pipeline completo de CI/CD que cumple con:

## ✅ Requisitos Implementados

### 1. Pruebas Automáticas al Push
- Se ejecutan en GitHub Actions
- Scripts en `pipeline-ci/`

### 2. Construcción de Imágenes Docker
- Dockerfile optimizado
- Multi-stage build

### 3. Despliegue Automático
- **Frontend**: Vercel
- **Backend**: Railway/AWS
- **Blue/Green**: Simulado

## 🚀 Uso

```bash
# NO instalar dependencias localmente
# El pipeline las instala automáticamente

# Ejecutar pipeline CI
./pipeline-ci/build-and-test.sh

# Ejecutar pipeline CD
./pipeline-cd/deploy.sh
```

## 📋 Configuración

1. Configura secrets en GitHub:
   - `VERCEL_TOKEN`
   - `RAILWAY_TOKEN`
   - `AWS_ACCESS_KEY_ID` (opcional)

2. Push a `main` activa el pipeline automáticamente

## 🔄 Flujo

1. **Push** → GitHub Actions
2. **CI**: Tests + Docker build
3. **CD**: Deploy Vercel + Railway
4. **Blue/Green**: Sin downtime