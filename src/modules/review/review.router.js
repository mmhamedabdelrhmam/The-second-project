

import express from 'express'
import * as review from './review.controller.js'
 import { postprotectRoutes,allowedTo } from '../auth/auth.controller.js'
const reviewRouter = express.Router()


 reviewRouter.post('/',postprotectRoutes,allowedTo('user'),review.postorcreatreview)
 reviewRouter.get('/',review.getAllreview)
 reviewRouter.get('/:id',review.getonereview)
 reviewRouter.put('/:id',postprotectRoutes,allowedTo('user'),review.updatereview)
 reviewRouter.delete('/:id',postprotectRoutes,allowedTo('admin','user'),review.Deletereview)

export default  reviewRouter