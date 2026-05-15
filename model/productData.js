const mongoose=require('mongoose');
const productSchema=mongoose.Schema({
    productId:String,
    productName:String,
    rating:Number
},
{   productId:String,
    productName:String,
    rating:Number

},
{   productId:String,
    productName:String,
    rating:Number

}
);
const productData=mongoose.model('product',productSchema)
module.exports=productData;

