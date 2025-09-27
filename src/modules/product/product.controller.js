

import { productmodel } from "../../../databases/models/product.model.js";
import { catchAsyncError } from "../../../utils/catchAsyncError.js";
import slugify from "slugify";
import { AppError } from "../../../utils/AppError.js";
import * as handlers from '../handlers/factor.handler.js'
import { Apifeatures } from "../../../utils/Apifeatures.js";



 export const postorcreatproduct = catchAsyncError(async (req ,res ) =>{
   req.body.slug =slugify(req.body.title) 
   req.body.imgCover = req.files.imgCover[0].filename
   req.body.images = req.files.images.map(obj => obj.filename)
    let result = new productmodel(req.body)
    await result.save()
    res.status(200).json({message:"success",result})
})


 export const getAllproduct = catchAsyncError(async (req ,res ) =>{
 let apifeatures = new Apifeatures(productmodel.find(),req.query).paginate().filter()
    .sort().search().fields()

   let result = await apifeatures.mongooseQuer
   res.status(200).json({ message: "success",page:apifeatures.page,result});
 })


 export const getoneproduct = catchAsyncError(async (req ,res, next ) =>{
    const {id} = req.params
    let result = await productmodel.findById(id).populate('reviews')
     if(!result){
      return  next(new AppError(`product not found`,404))
    }
    res.status(200).json({message:"success",result})
 })

  export const updatebroduct = catchAsyncError(async (req ,res, next ) =>{
    const {id} = req.params
     req.body.imgCover = req.files.imgCover[0].filename;
     req.body.images = req.files.images.map(obj => obj.filename);
    if(req.body.title){
         req.body.slug = slugify(req.body.title)
    }
    let result = await productmodel.findByIdAndUpdate(id,req.body,{new:true})
    if(!result){
      return  next(new AppError(`product not found`,404))
    }
    res.status(200).json({message:"success",result})
 })

  export const Deleteproduct =handlers.deleteOne(productmodel); 