// import jwt from "jsonwebtoken";

// const generatedAcessToken =async (userId)=>
// {
//     const token= await jwt.sign(
//         {id:userId

//         },
//          process.env.SECRET_KEY_ACCESS_TOKEN, { expiresIn :"5h" });

//     return token
// }
// export default generatedAcessToken



import jwt from 'jsonwebtoken'

const generatedAccessToken = (user)=>{
    const token = jwt.sign(
        {
            userId :user._id,
            systemRole:user.systemRole,
            designation:user.designation,
            permissions:user.permissions||[],
        },
        process.env.SECRET_KEY_ACCESS_TOKEN,{ expiresIn:'5h'});
    
        return token
}
export default generatedAccessToken