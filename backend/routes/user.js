const UserStore = require('../models/user');
const authMiddleware = require('../middleware/auth');

async function userRoutes(fastify, options) {
  
  // Protected profile endpoint
  fastify.get('/profile', {
    preHandler: authMiddleware
  }, async (request, reply) => {
    try {
      const userId = request.user.userId;

      // Get user from store
      const user = await UserStore.findById(userId);
      
      if (!user) {
        return reply.status(404).send({
          error: 'Not Found',
          message: 'User not found'
        });
      }

      // Return user profile (without password)
      reply.send({
        user: UserStore.sanitizeUser(user),
        message: 'Profile retrieved successfully'
      });

    } catch (error) {
      fastify.log.error(error);
      reply.status(500).send({
        error: 'Internal Server Error',
        message: 'Failed to get profile'
      });
    }
  });

  // Update profile endpoint (bonus feature)
  fastify.put('/profile', {
    preHandler: authMiddleware,
    schema: {
      body: {
        type: 'object',
        properties: {
          name: { type: 'string', minLength: 2 }
        }
      }
    }
  }, async (request, reply) => {
    try {
      const userId = request.user.userId;
      const { name } = request.body;

      // Update user
      const updatedUser = await UserStore.updateById(userId, { name });
      
      if (!updatedUser) {
        return reply.status(404).send({
          error: 'Not Found',
          message: 'User not found'
        });
      }

      reply.send({
        user: UserStore.sanitizeUser(updatedUser),
        message: 'Profile updated successfully'
      });

    } catch (error) {
      fastify.log.error(error);
      reply.status(500).send({
        error: 'Internal Server Error',
        message: 'Failed to update profile'
      });
    }
  });
}

module.exports = userRoutes;