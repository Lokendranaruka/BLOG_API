// middleware/roleMiddleware.js
const jwt = require("jsonwebtoken");

const roleMiddleware = (...allowedRoles) => {
    return (req, res, next) => {
    try {
    const authHeader = req.headers["authorization"];
    if (!authHeader) {
        return res.status(401).json({ message: "No token provided" });
    }

    const token = authHeader.split(" ")[1];
        if (!token) {
        return res.status(401).json({ message: "Unauthorized: Token missing" });
        }

        // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // Attach user info to request
    req.user = decoded;

      // Check role
      if (!allowedRoles.includes(decoded.role)) {
        return res.status(403).json({ message: "Forbidden: Access denied" });
      }

      next();
    } catch (error) {
      return res.status(401).json({ message: "Invalid or expired token" });
    }
  };
};

module.exports = roleMiddleware;
