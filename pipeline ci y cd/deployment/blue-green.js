const http = require('http');

class BlueGreenDeployment {
  constructor() {
    this.environments = {
      blue: { port: 3000, status: 'active', version: '1.0.0' },
      green: { port: 3001, status: 'inactive', version: '1.1.0' }
    };
    this.activeEnv = 'blue';
  }

  async healthCheck(port) {
    return new Promise((resolve) => {
      const req = http.get(`http://localhost:${port}/health`, (res) => {
        resolve(res.statusCode === 200);
      });
      req.on('error', () => resolve(false));
      req.setTimeout(5000, () => {
        req.destroy();
        resolve(false);
      });
    });
  }

  async deploy() {
    console.log('🔵 Iniciando despliegue Blue/Green...');
    
    const inactiveEnv = this.activeEnv === 'blue' ? 'green' : 'blue';
    const inactivePort = this.environments[inactiveEnv].port;
    
    console.log(`📦 Desplegando nueva versión en ${inactiveEnv} (puerto ${inactivePort})...`);
    await this.sleep(2000);
    
    console.log('🔍 Ejecutando health checks...');
    const isHealthy = await this.healthCheck(inactivePort);
    
    if (!isHealthy) {
      console.log('❌ Health check falló - Rollback automático');
      return false;
    }
    
    console.log('✅ Health checks pasaron');
    console.log(`🔄 Cambiando tráfico de ${this.activeEnv} a ${inactiveEnv}...`);
    
    await this.gradualTrafficSwitch(inactiveEnv);
    
    this.activeEnv = inactiveEnv;
    this.environments[this.activeEnv].status = 'active';
    this.environments[inactiveEnv === 'blue' ? 'green' : 'blue'].status = 'inactive';
    
    console.log(`🟢 Despliegue ${inactiveEnv} completado exitosamente`);
    console.log('🗑️ Limpiando versión anterior...');
    await this.sleep(1000);
    console.log('✨ Despliegue Blue/Green completado');
    
    return true;
  }

  async gradualTrafficSwitch(newEnv) {
    const steps = [10, 25, 50, 75, 100];
    for (const percentage of steps) {
      console.log(`   📊 Dirigiendo ${percentage}% del tráfico a ${newEnv}`);
      await this.sleep(1000);
    }
  }

  sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
}

module.exports = BlueGreenDeployment;