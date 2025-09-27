

import express from 'express'
import * as brands from './brands.controller.js'
import { validation } from '../../middleware/validation.js'
import { creatbrandschema,getOnebrandSchema,updateprandSchema,deletebrandSchema } from './brand.validation.js'
 import { uplodeSinglefile } from '../../middleware/fileuplode.js' 
 import { postprotectRoutes,allowedTo } from '../auth/auth.controller.js'
const brandRouter = express.Router()


brandRouter.post('/',postprotectRoutes,allowedTo('admin'),uplodeSinglefile('logo','brand'),validation(creatbrandschema),brands.postorcreatbrand)
brandRouter.get('/',brands.getAllbrand)
brandRouter.get('/:id',validation(getOnebrandSchema),brands.getonebrand)
brandRouter.put('/:id',postprotectRoutes,allowedTo('admin'),uplodeSinglefile('logo','brand'),validation(updateprandSchema),brands.updatebrand)
brandRouter.delete('/:id',postprotectRoutes,allowedTo('admin'),validation(deletebrandSchema),brands.Deletebrand)

export default brandRouter

