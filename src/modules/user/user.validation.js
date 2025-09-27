


import Joi from "joi";


export const creatuserschema = Joi.object({
    name:Joi.string().min(3).required(),
   password:Joi.string().min(6).required(),
   email:Joi.string().trim().required(),
   phone:Joi.string().required()
}) 

export const getOneuserSchema = Joi.object({
    id:Joi.string().hex().length(24).required()
}) 


export const updateuserschema = Joi.object({
      id:Joi.string().hex().length(24).required(),
       email:Joi.string().trim(),
       password:Joi.string().min(6),
        name:Joi.string().min(3)
})

export const deleteuserSchema = Joi.object({
    id:Joi.string().hex().length(24).required()
}) 