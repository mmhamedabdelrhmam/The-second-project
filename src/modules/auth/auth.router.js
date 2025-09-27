

import express from 'express'
import { postsignUp,postsignIn } from './auth.controller.js'
const authRouter = express.Router()


authRouter.post('/signUp',postsignUp)
authRouter.post('/signIn',postsignIn)


export default authRouter
 