
import express from 'express'
import {postorcreatcategory,getAllcategory,getonecategory,updatecategory,Deletecategory} from './category.controller.js'
import subcategoryRouter from '../subcategory/subcategory.router.js'
import { validation } from '../../middleware/validation.js'
 import { creatcategoryschema,getOnecategorySchema,updatecategorySchema,deletecategorySchema } from './category.validation.js'
  import { uplodeSinglefile } from '../../middleware/fileuplode.js' 
 const categoryRouter = express.Router() 



categoryRouter.use('/:categoryId/subcategory',subcategoryRouter)

categoryRouter.post('/',uplodeSinglefile('image','category'),validation(creatcategoryschema),postorcreatcategory)
categoryRouter.get('/',getAllcategory)
categoryRouter.get('/:id',validation(getOnecategorySchema),getonecategory)
categoryRouter.put('/:id',uplodeSinglefile('image','category'),validation(updatecategorySchema),updatecategory)
categoryRouter.delete('/:id',validation(deletecategorySchema),Deletecategory)

export default categoryRouter

