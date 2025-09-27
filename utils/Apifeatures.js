
  export class Apifeatures{

    constructor(mongooseQuer,querystring){
    this.mongooseQuer=mongooseQuer;
    this.querystring=querystring
    }
    // pagenation 
    
    paginate(){
    let page = this.querystring.page * 1 || 1
    if(this.querystring.page <=0)page=1
    let skip = (page-1) * 2
    this.page=page
    this.mongooseQuer.skip(skip).limit(9)
    return this;
    }

   // filtaration

    filter(){ 
   let filterObj = {};
for (let key in this.querystring) {
  if (key.includes('[') && key.includes(']')) {
    const field = key.split('[')[0]; 
    const operator = key.split('[')[1].replace(']', ''); 
    if (!filterObj[field]) filterObj[field] = {};
    filterObj[field][`$${operator}`] = Number(this.querystring[key]); // يحوّل القيم لأرقام
  } else if (!['page', 'sort', 'fields', 'keyword'].includes(key)) {
    filterObj[key] = this.querystring[key];
 }
}
  this.mongooseQuer.find(filterObj)
  return this;
    }


    sort(){
        if(this.querystring.sort){
    let sortedBy = this.querystring.sort.split(',').join(' ')
    this.mongooseQuer.sort(sortedBy)
  }
  return this;
    }

    search(){
if(this.querystring.keyword){
    this.mongooseQuer.find({$or:[{title:{$regex:this.querystring.keyword,$options:'i'}},
        {description:{$regex:this.querystring.keyword,$options:'i'}}
    ]})
   
  }
  return this;
    }

    fields(){
        if(this.querystring.fields){
    let fields = this.querystring.fields.split(',').join(' ')
    this.mongooseQuer.select(fields)
  }
   return this;
    }
    
 }
