

process.on('uncaughtException',(err)=>{
   console.log('uncaughtException',err)
})

import express from 'express'
import { dbconnection } from './databases/dbconnection.js'
 import * as dotenv from 'dotenv'
 dotenv.config()
 import morgan from 'morgan'
import { init } from './src/modules/index.Routes.js'
 


dbconnection()
const app = express()                           
const port = 10000

app.use(express.json())
app.use(morgan('dev'))
app.use(express.static('uploads'))

  init(app)
//دي جواها كل ال(Routers)الخاص بي المشروع كله 

app.listen(port, () =>{
     console.log(`server is running...... ${port}!`) 
 })
 process.on('unhandledRejection',(err)=>{
    console.log('unhandledRejection',err);
 })