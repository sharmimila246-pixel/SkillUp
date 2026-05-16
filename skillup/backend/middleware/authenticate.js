import jwt from 'jsonwebtoken';

/**
 * Authentication middleware that verifies JWT token and attaches user payload to req.user.
 * If token is missing or invalid, responds with 401 Unauthorized.
 */
export const authenticate = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  if (!authHeader) {
    return res.status(401).json({ message: 'Access denied. No token provided.' });
  }

  const token = authHeader.split(' ')[1]; // Expected format: "Bearer <token>"
  if (!token) {
    return res.status(401).json({ message: 'Access denied. Invalid token format.' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret');
    req.user = decoded; // decoded should contain at least { id, role }
    next();
  } catch (err) {
    return res.status(401).json({ message: 'Invalid token.', error: err.message });
  }
};

/**
 * Authorization middleware factory that ensures the authenticated user has one of the allowed roles.
 * Usage: router.get('/something', authenticate, authorize(['accountant']), handler);
 */
export const authorize = (allowedRoles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ message: 'User not authenticated.' });
    }
    const userRole = req.user.role;
    const rolesArray = Array.isArray(allowedRoles) ? allowedRoles : [allowedRoles];
    if (!rolesArray.includes(userRole)) {
      return res.status(403).json({ message: 'Access denied: insufficient permissions.' });
    }
    next();
  };
};
