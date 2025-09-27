



import Joi from "joi";


export const creatproductschema = Joi.object({
   title:Joi.string().min(2).trim().required(),
   price:Joi.number().min(0).required(),
   description:Joi.string().min(5).max(300).trim(),
   quantity:Joi.number().min(0).required(),
   sold:Joi.number().min(0).required(),
   category:Joi.string().required(),
   subCategory:Joi.string().required(),
   brand:Joi.string().required(),
   ratingCount:Joi.number().min(0).required(),
   ratingAvg:Joi.number().min(1).max(5).required()
}) 

export const getOneproductSchema = Joi.object({
    id:Joi.string().hex().length(24).required()
}) 


export const updateproductschema = Joi.object({
   title:Joi.string().min(2).trim().required(),
    id:Joi.string().hex().length(24).required()
})

export const deleteproductSchema = Joi.object({
    id:Joi.string().hex().length(24).required()
})