const http = require('http');
const httpProxy = require('http-proxy-middleware');

class LoadBalancer {
  constructor() {
    this.servers = {
      blue: { url: 'http://localhost:3000', weight: 100 },
      green: { url: 'http://localhost:3001', weight: 0 }
    };
    this.port = 8080;
  }

  updateTrafficSplit(blueWeight, greenWeight) {
    this.servers.blue.weight = blueWeight;
    this.servers.green.weight = greenWeight;
    console.log(`🔄 Tráfico actualizado - Blue: ${blueWeight}%, Green: ${greenWeight}%`);
  }

  getTargetServer() {
    const random = Math.random() * 100;
    return random < this.servers.blue.weight ? 'blue' : 'green';
  }

  start() {
    const proxy = httpProxy.createProxyMiddleware({
      target: this.servers.blue.url,
      changeOrigin: true,
      router: (req) => {
        const target = this.getTargetServer();
        return this.servers[target].url;
      },
      onProxyReq: (proxyReq, req, res) => {
        const target = this.getTargetServer();
        console.log(`📡 Redirigiendo ${req.url} a ${target}`);
      }
    });

    const server = http.createServer(proxy);
    
    server.listen(this.port, () => {
      console.log(`🌐 Load Balancer ejecutándose en puerto ${this.port}`);
      console.log(`📊 Blue: ${this.servers.blue.weight}%, Green: ${this.servers.green.weight}%`);
    });

    return server;
  }
}

module.exports = LoadBalancer;