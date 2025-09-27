


import express from 'express'
import * as product from './product.controller.js'
const broductRouter = express.Router()
import { validation } from '../../middleware/validation.js'
import { creatproductschema,getOneproductSchema,updateproductschema,deleteproductSchema } from './product.validation.js'
import { uplodeMixoffiles } from '../../middleware/fileuplode.js'
import { postprotectRoutes,allowedTo } from '../auth/auth.controller.js'


let fieldsArray = [{ name: 'imgCover', maxCount: 1 }, { name: 'images', maxCount: 4 }]

broductRouter.post('/',postprotectRoutes,allowedTo('admin','user'),uplodeMixoffiles(fieldsArray,'product'),validation(creatproductschema),product.postorcreatproduct)
broductRouter.get('/',product.getAllproduct)
broductRouter.get('/:id',validation(getOneproductSchema),product.getoneproduct)
broductRouter.put('/:id',postprotectRoutes,allowedTo('admin'),uplodeMixoffiles(fieldsArray,'product'),validation(updateproductschema),product.updatebroduct)
broductRouter.delete('/:id',postprotectRoutes,allowedTo('admin'),validation(deleteproductSchema),product.Deleteproduct)

export default broductRouter


