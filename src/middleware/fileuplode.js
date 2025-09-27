

import multer from "multer";
import { AppError } from "../../utils/AppError.js"; 
import {v4 as uuidv4} from 'uuid'


 export const uplodeSinglefile = (fieldName,folderName)=>{

  const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, `uploads/${folderName}`)
  },
  filename: function (req, file, cb) {
    cb(null, uuidv4() + '-' + file.originalname)
  }
})
function fileFilter (req, file, cb) {
   if(file.mimetype.startsWith('image')){
      cb(null, true)
   }else{
       cb(new AppError('images only',400), false)
   }
}
const upload = multer({ storage,fileFilter }) 
  return upload.single(fieldName)
  }



  
 export const uplodeMixoffiles = (arrayoffields,folderName)=>{

  const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, `uploads/${folderName}`)
  },
  filename: function (req, file, cb) {
    cb(null, uuidv4() + '-' + file.originalname)
  }
})
function fileFilter (req, file, cb) {
   if(file.mimetype.startsWith('image')){
      cb(null, true)
   }else{
       cb(new AppError('images only',400), false)
   }
}
const upload = multer({ storage,fileFilter }) 
  return upload.fields(arrayoffields)
  }


// (fileuploade) 


//   let options = (folderName) =>{
//     const storage = multer.diskStorage({
//   destination: function (req, file, cb) {
//     cb(null, `uploads/${folderName}`)
//   },
//   filename: function (req, file, cb) {
//     cb(null, uuidv4() + '-' + file.originalname)
//   }
// })
// function fileFilter (req, file, cb) {
//    if(file.mimetype.startsWith('image')){
//       cb(null, true)
//    }else{
//        cb(new AppError('images only',400), false)
//    }
// }
//    return multer({ storage,fileFilter }) 
//   }

//   export const uplodeMixoffiles = (arrayoffields,folderName)=> {
//     return options(folderName).fields(arrayoffields)
//   }
  
//    export const uplodeSinglefile = (fieldName,folderName)=>{
//     return options(folderName).single(fieldName)
//    }
      
  