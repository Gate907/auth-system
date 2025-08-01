const fastify = require('fastify')({ logger: true });

// Register CORS plugin
fastify.register(require('@fastify/cors'), {
  origin: 'http://localhost:3000', // React dev server
  credentials: true
});

// Import routes
const authRoutes = require('./routes/auth');
const userRoutes = require('./routes/user');

// Register routes
fastify.register(authRoutes, { prefix: '/api' });
fastify.register(userRoutes, { prefix: '/api' });

// Root endpoint
fastify.get('/', async (request, reply) => {
  return { 
    message: 'Auth System API', 
    version: '1.0.0',
    endpoints: {
      health: 'GET /health',
      register: 'POST /api/register',
      login: 'POST /api/login',
      profile: 'GET /api/profile (requires JWT)'
    }
  };
});

// Health check endpoint
fastify.get('/health', async (request, reply) => {
  return { status: 'OK', message: 'Server is running' };
});

// Error handler
fastify.setErrorHandler((error, request, reply) => {
  fastify.log.error(error);
  reply.status(500).send({
    error: 'Internal Server Error',
    message: error.message
  });
});

// Start server
const start = async () => {
  try {
    await fastify.listen({ port: 5000, host: '0.0.0.0' });
    console.log('Server running on http://localhost:5000');
  } catch (err) {
    fastify.log.error(err);
    process.exit(1);
  }
};

start();