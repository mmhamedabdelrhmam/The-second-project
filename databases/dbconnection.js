


import mongoose from "mongoose";

export function dbconnection(){
 mongoose.connect( process.env.DB_connections).then(()=>{
   console.log('database is conected');
 }).catch((err)=>{
  console.log('database error',err);
 })
   
} 


//(mongoDB Compas)









