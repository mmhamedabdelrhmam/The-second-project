

import Joi from "joi";


export const creatsubcategoryschema = Joi.object({
    name:Joi.string().min(2).required(),
    category:Joi.string().required()
}) 

export const getOnesubcategorySchema = Joi.object({
    id:Joi.string().hex().length(24).required()
}) 


export const updatesubcategoryschema = Joi.object({
      id:Joi.string().hex().length(24).required(),
       name:Joi.string().min(2).required(),
       category:Joi.string().required()
})

export const deletesubcategorySchema = Joi.object({
    id:Joi.string().hex().length(24).required()
}) 