// import jwt from "jsonwebtoken";
// import UserModel from "../models/Users.js";

// const generatedRefreshToken = async (userId) => {
//   const token = await jwt.sign(
//     { id: userId },
//     process.env.SECRET_KEY_REFRESH_TOKEN, // Use a different secret key
//     { expiresIn: "7d" }, // Refresh tokens usually have longer validity
//   );
//   const updatedRefreshTokenUser = await UserModel.updateOne(
//     { _id: userId },
//     {
//       refresh_token: token,
//     },
//   );
//   return token;
// };

// export default generatedRefreshToken;



import jwt from "jsonwebtoken";
import UserModel from "../models/Users.js";

const generateRefreshToken = async (user) => {

  const token = jwt.sign(
    { userId: user._id },
    process.env.SECRET_KEY_REFRESH_TOKEN,
    { expiresIn: "7d" }
  );

  // Save refresh token in DB
  await UserModel.findByIdAndUpdate(user._id, {
    refreshToken: token,
  });

  return token;
};

export default generateRefreshToken;