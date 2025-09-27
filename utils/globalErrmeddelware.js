


let mood= "dev"

export const globalErrMidelware = (err, req, res, next) => {
   if(mood=="dev"){
    devmode(err,res)
   }else{
    prodmode(err,res)
   }
  
}


const prodmode = (err,res) =>{
 let code = err.statusCode || 500
   res.status(code).json({statusCode:code,message:err.message})
}


const devmode = (err,res) =>{
 let code = err.statusCode || 500
   res.status(code).json({statusCode:code,message:err.message,stack:err.stack})
}