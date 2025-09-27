


import { reviewmodel } from "../../../databases/models/review.model.js";
import { catchAsyncError } from "../../../utils/catchAsyncError.js";
import { AppError } from "../../../utils/AppError.js";
import * as handlers from '../handlers/factor.handler.js'
import { Apifeatures } from "../../../utils/Apifeatures.js";


 export const postorcreatreview = catchAsyncError(async (req ,res,next ) =>{
    req.body.user = req.user._id
    let isReview = await reviewmodel.findOne({user:req.user._id,product:req.body.product})
    if(isReview) return next(new AppError('You created a review before',409))
    let result = new reviewmodel(req.body)
    await result.save()
    res.status(200).json({message:"success",result})
})


 export const getAllreview = catchAsyncError(async (req ,res ) =>{
 let apifeatures = new Apifeatures(reviewmodel.find(),req.query).paginate().filter()
    .sort().search().fields()

   let result = await apifeatures.mongooseQuer
   res.status(200).json({ message: "success",page:apifeatures.page,result}); 

 })

 export const getonereview = catchAsyncError(async (req ,res, next ) =>{
    const {id} = req.params
    let result = await reviewmodel.findById(id)
     if(!result){
      return  next(new AppError(`review not found`,404))
    }
    res.status(200).json({message:"success",result})
 })

  export const updatereview = catchAsyncError(async (req ,res, next ) =>{
    const {id} = req.params
    let result = await reviewmodel.findOneAndUpdate({_id:id,user:req.user._id},req.body,{new:true})
    if(!result){
      return  next(new AppError(`review not found or you are not authorize to perform this action`,404))
    }
    res.status(200).json({message:"success",result})
 })

  export const Deletereview = handlers.deleteOne(reviewmodel) 