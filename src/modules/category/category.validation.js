
import Joi from "joi";


export const creatcategoryschema = Joi.object({
    name:Joi.string().min(2).max(25).required()
})

export const getOnecategorySchema = Joi.object({
    id:Joi.string().hex().length(24).required()
})

export const updatecategorySchema = Joi.object({
     id:Joi.string().hex().length(24).required(),
     name:Joi.string().min(2).max(25).required()
})

export const deletecategorySchema = Joi.object({
    id:Joi.string().hex().length(24).required()
})