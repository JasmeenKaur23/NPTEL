// const authorizeRole = (...allowedRoles) => {
//   return (request, response, next) => {
//     try {

//       // role should come from decoded JWT
//       const userRole = request.userRole;

//       if (!userRole) {
//         return response.status(403).json({
//           message: "Role not found in token",
//           success: false,
//           error: true,
//         });
//       }

//       // check if role allowed
//       if (!allowedRoles.includes(userRole)) {
//         return response.status(403).json({
//           message: "Access denied",
//           success: false,
//           error: true,
//         });
//       }

//       next();

//     } catch (error) {
//       return response.status(500).json({
//         message: "Authorization error",
//         success: false,
//         error: true,
//       });
//     }
//   };
// };

// export default authorizeRole;



const authorizeRole = ({
  allowedSystemRoles = [],
  allowedDesignations = [],
  requiredPermissions = [],
}) => {
  return (req, res, next) => {
    const user = req.user;

    if (!user) {
      return res.status(401).json({
        message: "Unauthorized",
      });
    }

    // ✅ SUPER ADMIN override
    if (
      allowedSystemRoles.length &&
      allowedSystemRoles.includes(user.systemRole)
    ) {
      return next();
    }

    // ✅ HOD override
    if (
      allowedDesignations.length &&
      allowedDesignations.includes(user.designation)
    ) {
      return next();
    }

    // ✅ Permission based access
    if (
      requiredPermissions.length &&
      Array.isArray(user.permissions) &&
      requiredPermissions.some(permission =>
        user.permissions.includes(permission)
      )
    ) {
      return next();
    }

    return res.status(403).json({
      message: "Access denied",
    });
  };
};

export default authorizeRole;