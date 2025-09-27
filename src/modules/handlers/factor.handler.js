

import { catchAsyncError } from "../../../utils/catchAsyncError.js"
import { AppError } from "../../../utils/AppError.js"


export const deleteOne = (model)=>{
   return catchAsyncError(async (req ,res,next ) =>{
    const {id} = req.params
    let result = await model.findByIdAndDelete(id)
    if(!result){
      return  next(new AppError(`Document not found`,404))
    }
   res.status(200).json({message:"success",result})
    
 })
}
