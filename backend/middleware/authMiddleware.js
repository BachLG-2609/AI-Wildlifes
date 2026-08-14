import jwt from "jsonwebtoken";

// =============================
// CHECK LOGIN
// =============================

export function protect(req, res, next) {
  const header = req.headers.authorization || "";

  const token = header.startsWith("Bearer ") ? header.split(" ")[1] : null;

  if (!token) {
    return res.status(401).json({
      message: "Not authorized, no token provided",
    });
  }

  try {
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET || "wildsense_dev_secret_change_me",
    );

    /*
      Token:

      {
        id,
        roleId,
        roleName
      }

    */

    req.user = decoded;

    req.userId = decoded.id;

    next();
  } catch (err) {
    return res.status(401).json({
      message: "Not authorized, invalid or expired token",
    });
  }
}

// =============================
// CHECK ROLE
// =============================

export function requireRole(...roles) {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({
        message: "Authentication required",
      });
    }

    if (!roles.includes(req.user.roleName)) {
      return res.status(403).json({
        message: "You do not have permission to perform this action",
      });
    }

    next();
  };
}
