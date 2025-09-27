

import express from 'express'
import * as user from './user.controller.js'
import { validation } from '../../middleware/validation.js'
import { creatuserschema,getOneuserSchema,updateuserschema,deleteuserSchema } from './user.validation.js'
const userRouter = express.Router()


userRouter.post('/',validation(creatuserschema),user.postorcreatuser)
userRouter.get('/',user.getAlluser)
userRouter.get('/:id',validation(getOneuserSchema),user.getoneuser)
userRouter.put('/:id',validation(updateuserschema),user.updateuser)
userRouter.delete('/:id',validation(deleteuserSchema),user.Deleteuser)
userRouter.patch('/changeuserpassword/:id',user.changeuserpassword)


export default userRouter
