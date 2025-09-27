

import mongoose from "mongoose";


const couponSchema = mongoose.Schema({
   code:{
    type:String,
    trim:true,
     required:[true,'coupon code required'],
    unique:true
   },
   discount:{
    type:Number,
    min:0,
    required:[true,'coupon discount required']
   },
   expires:{
     type:Date,
     required:[true,'coupon data required'],
   },
},{timestamps:true})

 export const couponmodel= mongoose.model('coupon',couponSchema) 