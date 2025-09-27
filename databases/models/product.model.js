



import mongoose from "mongoose";


const productSchema = mongoose.Schema({
   title:{
    type:String,
    unique:[true,'product title is unique'],
    trim:true,
    required:[true,'product title is required'],
    minLength:[2,'too short category name']
   },
   slug:{
    type:String,
    lowercase:true,
    required:true
   },
   price:{
     type:Number,
     required:[true,'product price required'],
     min:0
   },
   priceAfterDiscount:{
    type:Number,
    min:0
   },
   ratingAvg:{
    type:Number,
    min:[1,'rating average must be greater then 1'],
    max:[5,'rating average must be less then 1']
   },
   ratingCount:{
    type:Number,
    default:0,
    min:0
   },
   description:{
    type:String,
    minLength:[5,'too short product description'],
    maxLength:[300,'too long product description'],
    required:[true,'product description required'],
    trim:true
   },
   quantity:{
    type:Number,
    default:0,
    min:0,
    required:[true,'product quantity required']
   },
   sold:{
    type:Number,
    default:0,
    min:0
   },
   imgCover:{
    type:String,
   },
   images:{
    type:[String],
   },
   category:{
    type:mongoose.Types.ObjectId,
    ref:'category',
    requires:[true,'product category required']
   },
   subCategory:{
    type:mongoose.Types.ObjectId,
    ref:'subCategory',
    required:[true,'product subcategory required']
   },
   brand:{
    type:mongoose.Types.ObjectId,
    ref:'brand',
    required:[true,'product brand required']
   },
},{timestamps:true})

  productSchema.post('init', (doc) => {
   doc.imgCover = process.env.BASE_URL + "/product/"+ doc.imgCover
   doc.images = doc.images.map((path=>process.env.BASE_URL + "/product/"+ path))
  })

  
  productSchema.virtual("reviews", {
  ref: "review", 
  foreignField: "product", 
  localField: "_id",
});
productSchema.set("toJSON", { virtuals: true });

 export const productmodel= mongoose.model('product',productSchema) 