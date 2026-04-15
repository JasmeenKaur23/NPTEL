export const  checkFirstLogin = (req,res,next)=>{
    if(req.user.isFirstLogin){
        return res.status(403).json({
            message:"Please change password first",
            success:false,
            firstLogin:true,
        });

    }

    next();
};