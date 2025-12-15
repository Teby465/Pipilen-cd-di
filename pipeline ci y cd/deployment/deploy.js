#!/usr/bin/env node

const BlueGreenDeployment = require('./blue-green');
const CanaryDeployment = require('./canary');

async function main() {
  const strategy = process.argv[2] || 'blue-green';
  
  console.log(`🚀 Iniciando despliegue con estrategia: ${strategy}`);
  console.log('=' .repeat(50));
  
  let success = false;
  
  try {
    if (strategy === 'blue-green') {
      const deployment = new BlueGreenDeployment();
      success = await deployment.deploy();
    } else if (strategy === 'canary') {
      const deployment = new CanaryDeployment();
      success = await deployment.deploy();
    } else {
      console.log('❌ Estrategia no válida. Usar: blue-green o canary');
      process.exit(1);
    }
    
    if (success) {
      console.log('\n🎉 Despliegue completado exitosamente');
      process.exit(0);
    } else {
      console.log('\n💥 Despliegue falló');
      process.exit(1);
    }
    
  } catch (error) {
    console.error('💥 Error durante el despliegue:', error.message);
    process.exit(1);
  }
}

if (require.main === module) {
  main();
}