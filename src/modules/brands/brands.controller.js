


import { brandmodel } from "../../../databases/models/brand.model.js";
import { catchAsyncError } from "../../../utils/catchAsyncError.js";
import slugify from "slugify";
import { AppError } from "../../../utils/AppError.js";
import * as handlers from '../handlers/factor.handler.js'
import { Apifeatures } from "../../../utils/Apifeatures.js";


 export const postorcreatbrand = catchAsyncError(async (req ,res ) =>{
    req.body.slug = slugify(req.body.name)
    req.body.logo = req.file.filename
    let result = new brandmodel(req.body)
    await result.save()
    res.status(200).json({message:"success",result})
})


 export const getAllbrand = catchAsyncError(async (req ,res ) =>{
 let apifeatures = new Apifeatures(brandmodel.find(),req.query).paginate().filter()
    .sort().search().fields()

   let result = await apifeatures.mongooseQuer
   res.status(200).json({ message: "success",page:apifeatures.page,result}); 

 })

 export const getonebrand = catchAsyncError(async (req ,res, next ) =>{
    const {id} = req.params
    let result = await brandmodel.findById(id)
     if(!result){
      return  next(new AppError(`brand not found`,404))
    }
    res.status(200).json({message:"success",result})
 })

  export const updatebrand = catchAsyncError(async (req ,res, next ) =>{
    const {id} = req.params
    req.body.slug = slugify(req.body.name)
    req.body.logo = req.file.filename
    let result = await brandmodel.findByIdAndUpdate(id,req.body,{new:true})
    if(!result){
      return  next(new AppError(`brand not found`,404))
    }
    res.status(200).json({message:"success",result})
 })

  export const Deletebrand = handlers.deleteOne(brandmodel)