
import { categorymodel } from "../../../databases/models/category.model.js";
import { catchAsyncError } from "../../../utils/catchAsyncError.js";
import slugify from "slugify";
import { AppError } from "../../../utils/AppError.js";
import * as handlers from '../handlers/factor.handler.js'
import { Apifeatures } from "../../../utils/Apifeatures.js";



 export const postorcreatcategory = catchAsyncError(async (req ,res ) =>{
    req.body.slug = slugify(req.body.name)
    req.body.image = req.file.filename
    let result = new categorymodel(req.body)
    await result.save()
    res.status(200).json({message:"success",result})
})


 export const getAllcategory = catchAsyncError(async (req ,res ) =>{
let apifeatures = new Apifeatures(categorymodel.find(),req.query).paginate().filter()
    .sort().search().fields() 
    let result = await apifeatures.mongooseQuer
    res.status(200).json({message:"success",page:apifeatures.page,result})
 })

 export const getonecategory = catchAsyncError(async (req ,res, next ) =>{
    const {id} = req.params
    let result = await categorymodel.findById(id)
     if(!result){
      return  next(new AppError(`category not found`,404))
    }
    res.status(200).json({message:"success",result})
 })

  export const updatecategory = catchAsyncError(async (req ,res, next ) =>{
    const {id} = req.params
    req.body.slug = slugify(req.body.name)
    req.body.image = req.file.filename
    let result = await categorymodel.findByIdAndUpdate(id,req.body,{new:true})
    if(!result){
      return  next(new AppError(`category not found`,404))
    }
    res.status(200).json({message:"success",result})
 })

  export const Deletecategory =handlers.deleteOne(categorymodel);