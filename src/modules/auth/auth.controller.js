

import { usermodel } from '../../../databases/models/user.model.js';
import bcrypt from 'bcrypt'
import jwt from "jsonwebtoken";
import { catchAsyncError } from '../../../utils/catchAsyncError.js';
import { AppError } from '../../../utils/AppError.js';


export const postsignUp = catchAsyncError(async (req ,res,next)=>{
   let found = await usermodel.findOne({email:req.body.email})
   if(found) return next(new AppError('user olready exsist',409))
      let user = new usermodel(req.body)
    await user.save()
  res.status(201).json({message:"success sginup",user})
   })
   
  
  export const postsignIn = catchAsyncError(async(req, res, next)=>{
  const { email, password} = req.body
   let isfound = await usermodel.findOne({ email })
   if(isfound){
   const match = await bcrypt.compare(password, isfound.password);
   if(match){
      let token = jwt.sign({name:isfound.name,role:isfound.role,userId:isfound._id},process.env.SECRET_KEY)
     res.status(200).json({message:"success login",token})
   }else{
      next(new AppError("invaled email or password",401)) 
   }
   }else{
    next(new AppError("invaled email or password",401)) 
   }
                                                                 
})

export const postprotectRoutes = catchAsyncError(async (req, res, next)=>{
  let {token} = req.headers
  if(!token) return next(new AppError('Token not provided',401))

    let decoded = await jwt.verify(token,process.env.SECRET_KEY)

    let user = await usermodel.findById(decoded.userId)
    if(!user) return next(new AppError('invalid token',401));
    if(user.passwordchangedAt){
    let changepasswordDate = parseInt(user.passwordchangedAt.getTime()/1000)
    if(changepasswordDate>decoded.iat) return next(new AppError('invalid token',401));
    }
    
    req.user = user
    next()

})


export const allowedTo = (...roles) => {
  return catchAsyncError(async (req,res,next)=> {
   if(!roles.includes(req.user.role))
return next(new AppError('You are not authorized to access this route.you are ' + req.user.role,401))
   next()
  })
}