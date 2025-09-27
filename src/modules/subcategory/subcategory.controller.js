

import { subCategorymodel } from "../../../databases/models/subcategory.model.js";
import { catchAsyncError } from "../../../utils/catchAsyncError.js";
import slugify from "slugify";
import { AppError } from "../../../utils/AppError.js";
import * as handlers from '../handlers/factor.handler.js'

 export const postorcreatsubcategory = catchAsyncError(async (req ,res ) =>{
    const {name,category} = req.body
    let result = new subCategorymodel({name,category,slug:slugify(name)})
    await result.save()
    res.status(200).json({message:"success",result})
})


 export const getAllsubcategory = catchAsyncError(async (req ,res ) =>{
    let filter= {}
    if(req.params.categoryId){
        filter={category:req.params.categoryId}
    }
let result = await subCategorymodel.find(filter)
    res.status(200).json({message:"success",result})
 })


 export const getonesubcategory = catchAsyncError(async (req ,res, next ) =>{
    const {id} = req.params
    let result = await subCategorymodel.findById(id)
     if(!result){
      return  next(new AppError(`subcategory not found`,404))
    }
    res.status(200).json({message:"success",result})
 })

  export const updatesubcategory = catchAsyncError(async (req ,res, next ) =>{
    const {id} = req.params
    const {name,category}= req.body
    let result = await subCategorymodel.findByIdAndUpdate(id,{name,category,slug:slugify(name)},{new:true})
    if(!result){
      return  next(new AppError(`subcategory not found`,404))
    }
    res.status(200).json({message:"success",result})
 })


  export const Deletesubcategory = handlers.deleteOne(subCategorymodel);