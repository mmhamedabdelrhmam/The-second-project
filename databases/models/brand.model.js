

import mongoose from "mongoose";


const brandSchema = mongoose.Schema({
   name:{
    type:String,
    unique:[true,'name is required'],
    trim:true,
    required:true,
    minLength:[2,'too short category name']
   },
    slug:{
    type:String,
    lowercase:true,
    required:true
   },
   logo:{
    type:String
   }
},{timestamps:true})

  brandSchema.post('init', (doc) => {
   doc.logo = process.env.BASE_URL + "/brand/"+ doc.logo
  })

 export const brandmodel= mongoose.model('brand',brandSchema) 


