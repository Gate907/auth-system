const bcrypt = require('bcryptjs');
const UserStore = require('../models/user');
const JWTUtils = require('../utils/jwt');

async function authRoutes(fastify, options) {
  
  // Register endpoint
  fastify.post('/register', {
    schema: {
      body: {
        type: 'object',
        required: ['email', 'password', 'name'],
        properties: {
          email: { type: 'string', format: 'email' },
          password: { type: 'string', minLength: 6 },
          name: { type: 'string', minLength: 2 }
        }
      }
    }
  }, async (request, reply) => {
    try {
      const { email, password, name } = request.body;

      // Check if user already exists
      const existingUser = await UserStore.findByEmail(email);
      if (existingUser) {
        return reply.status(400).send({
          error: 'Bad Request',
          message: 'User with this email already exists'
        });
      }

      // Hash password
      const saltRounds = 12;
      const hashedPassword = await bcrypt.hash(password, saltRounds);

      // Create user
      const user = await UserStore.create({
        email,
        password: hashedPassword,
        name
      });

      // Generate JWT token
      const token = JWTUtils.generateToken({
        userId: user.id,
        email: user.email,
        name: user.name
      });

      // Return user data (without password) and token
      reply.status(201).send({
        message: 'User registered successfully',
        user: UserStore.sanitizeUser(user),
        token
      });

    } catch (error) {
      fastify.log.error(error);
      reply.status(500).send({
        error: 'Internal Server Error',
        message: 'Failed to register user'
      });
    }
  });

  // Login endpoint
  fastify.post('/login', {
    schema: {
      body: {
        type: 'object',
        required: ['email', 'password'],
        properties: {
          email: { type: 'string', format: 'email' },
          password: { type: 'string', minLength: 1 }
        }
      }
    }
  }, async (request, reply) => {
    try {
      const { email, password } = request.body;

      // Find user by email
      const user = await UserStore.findByEmail(email);
      if (!user) {
        return reply.status(401).send({
          error: 'Unauthorized',
          message: 'Invalid email or password'
        });
      }

      // Verify password
      const isValidPassword = await bcrypt.compare(password, user.password);
      if (!isValidPassword) {
        return reply.status(401).send({
          error: 'Unauthorized',
          message: 'Invalid email or password'
        });
      }

      // Generate JWT token
      const token = JWTUtils.generateToken({
        userId: user.id,
        email: user.email,
        name: user.name
      });

      // Return user data (without password) and token
      reply.send({
        message: 'Login successful',
        user: UserStore.sanitizeUser(user),
        token
      });

    } catch (error) {
      fastify.log.error(error);
      reply.status(500).send({
        error: 'Internal Server Error',
        message: 'Failed to login'
      });
    }
  });
}

module.exports = authRoutes;