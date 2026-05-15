//server file
const express=require('express');
const app=new express();
const PORT=3000;
app.use(express.json());//must if any 0 error found in mongodb
require('./connection')
const productData=require('./model/productData')
//API to read data
app.get('/products',async(req,res)=>{
    const data=await productData.find()
    res.send(data);
});
//API for creating a document
app.post('/newproduct',(req,res)=>{
    var item=req.body;
    const data=new productData(item)
    const savedItem=data.save();
    res.send("Post Successful");
});
//server in listening mode
app.listen(PORT,()=>{
    console.log(`Server is listening at port number ${PORT}`)
})