


import { usermodel } from "../../../databases/models/user.model.js";
import { catchAsyncError } from "../../../utils/catchAsyncError.js";
import { AppError } from "../../../utils/AppError.js";
import * as handlers from '../handlers/factor.handler.js'
import { Apifeatures } from "../../../utils/Apifeatures.js";


 export const postorcreatuser = catchAsyncError(async (req ,res,next ) =>{
  let user = await usermodel.findOne({email:req.body.email})
  if(user) return next(new AppError('acount already exist',409))
      let result = new usermodel(req.body)
      await result.save()
      res.status(200).json({message:"success",result})
  })



 export const getAlluser = catchAsyncError(async (req ,res ) =>{
 let apifeatures = new Apifeatures(usermodel.find(),req.query).paginate().filter()
    .sort().search().fields()

   let result = await apifeatures.mongooseQuer
   res.status(200).json({ message: "success",page:apifeatures.page,result}); 

 })

 export const getoneuser = catchAsyncError(async (req ,res, next ) =>{
    const {id} = req.params
    let result = await usermodel.findById(id)
     if(!result){
      return  next(new AppError(`user not found`,404))
    }
    res.status(200).json({message:"success",result})
 })

  export const updateuser = catchAsyncError(async (req ,res, next ) =>{
    const {id} = req.params
    let result = await usermodel.findByIdAndUpdate(id,req.body,{new:true})
    if(!result){
      return next(new AppError(`user not found`,404))
    }
    res.status(200).json({message:"success",result})
 });

  export const Deleteuser = handlers.deleteOne(usermodel);


    export const changeuserpassword = catchAsyncError(async (req ,res, next ) =>{
    const {id} = req.params
    req.body.passwordchangedAt = Date.now()
    let result = await usermodel.findByIdAndUpdate(id,req.body,{new:true})
    if(!result){
      return  next(new AppError(`user not found`,404))
    }
    res.status(200).json({message:"success",result})
 });