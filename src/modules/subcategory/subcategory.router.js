

import express from 'express'
import * as subcategory from './subcategory.controller.js'
import { validation } from '../../middleware/validation.js'
import { creatsubcategoryschema,getOnesubcategorySchema,updatesubcategoryschema,deletesubcategorySchema } from './subcategory.validation.js'
const subcategoryRouter = express.Router({mergeParams:true})

subcategoryRouter.post('/',validation(creatsubcategoryschema),subcategory.postorcreatsubcategory)
subcategoryRouter.get('/',subcategory.getAllsubcategory)
subcategoryRouter.get('/:id',validation(getOnesubcategorySchema),subcategory.getonesubcategory)
subcategoryRouter.put('/:id',validation(updatesubcategoryschema),subcategory.updatesubcategory)
subcategoryRouter.delete('/:id',validation(deletesubcategorySchema),subcategory.Deletesubcategory)

export default subcategoryRouter

  