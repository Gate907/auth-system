const JWTUtils = require('../utils/jwt');

const authMiddleware = async (request, reply) => {
  try {
    const authHeader = request.headers.authorization;
    
    if (!authHeader) {
      return reply.status(401).send({
        error: 'Unauthorized',
        message: 'No authorization header provided'
      });
    }

    const token = authHeader.split(' ')[1]; // Extract token from "Bearer TOKEN"
    
    if (!token) {
      return reply.status(401).send({
        error: 'Unauthorized',
        message: 'No token provided'
      });
    }

    // Verify token
    const decoded = JWTUtils.verifyToken(token);
    
    // Add user info to request object
    request.user = decoded;
    
  } catch (error) {
    return reply.status(401).send({
      error: 'Unauthorized',
      message: error.message
    });
  }
};

module.exports = authMiddleware;