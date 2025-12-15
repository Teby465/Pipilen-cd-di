# Guía de Seguridad - Variables de Entorno y Secretos

## 🔐 Manejo Seguro de Secretos

### Variables de Entorno Locales
```bash
# Copiar archivo de ejemplo
cp .env.example .env

# Editar con valores reales (NUNCA commitear .env)
nano .env
```

### GitHub Secrets
Configurar en: `Settings > Secrets and variables > Actions`

**Requeridos:**
- `PROD_API_KEY` - API key de producción
- `JWT_SECRET` - Secret para JWT tokens
- `DATABASE_URL` - URL de base de datos
- `VERCEL_TOKEN` - Token de Vercel
- `RAILWAY_TOKEN` - Token de Railway

### Validación de Seguridad
- ✅ Variables críticas validadas en producción
- ✅ Archivos .env excluidos de Git
- ✅ Secrets separados por entorno
- ✅ Usuario no-root en Docker
- ✅ Health checks implementados

### Buenas Prácticas
1. **Nunca** hardcodear secretos en código
2. Usar diferentes secretos por entorno
3. Rotar secretos regularmente
4. Validar variables críticas al inicio
5. Usar environments en GitHub Actions