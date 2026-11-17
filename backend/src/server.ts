import app from './app';
import { ENV } from './config/env';
import prisma from './config/db';

const server = app.listen(ENV.PORT, () => {
  console.log(`=======================================================`);
  console.log(`⚡ Supreme Batteries Backend API Server`);
  console.log(`⚡ Environment : ${ENV.NODE_ENV}`);
  console.log(`⚡ Port        : ${ENV.PORT}`);
  console.log(`⚡ Health Check: http://localhost:${ENV.PORT}/api/health`);
  console.log(`⚡ Public API  : http://localhost:${ENV.PORT}/api`);
  console.log(`⚡ Admin API   : http://localhost:${ENV.PORT}/api/admin`);
  console.log(`=======================================================`);
});

// Graceful shutdown
async function gracefulShutdown(signal: string) {
  console.log(`\nReceived ${signal}. Shutting down gracefully...`);
  server.close(async () => {
    console.log('HTTP server closed.');
    await prisma.$disconnect();
    console.log('Database connection disconnected.');
    process.exit(0);
  });
}

process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
process.on('SIGINT', () => gracefulShutdown('SIGINT'));
