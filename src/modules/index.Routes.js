

import { globalErrMidelware } from "../../utils/globalErrmeddelware.js"
import { AppError } from "../../utils/AppError.js"
import categoryRouter from "./category/category.router.js"
import subcategoryRouter from "./subcategory/subcategory.router.js"
import brandRouter from "./brands/brands.router.js"
import broductRouter from "./product/product.router.js"
import userRouter from "./user/user.router.js"
import authRouter from "./auth/auth.router.js"
import reviewRouter from "./review/review.router.js"




export function init (app){
app.use('/api/v1/categories',categoryRouter)
app.use('/api/v2/subcategories',subcategoryRouter)
app.use('/api/v3/brands',brandRouter)
app.use('/api/v4/broduct',broductRouter)
app.use('/api/v5/user',userRouter)
app.use('/api/v6/authuser',authRouter)
 app.use('/api/v7/review',reviewRouter)


 app.all(/.*/,(req, res, next) => {
   next(new AppError("can't access this endpoint" +req.originalUrl,404))
})

app.use(globalErrMidelware)
}