const mongoose=require('mongoose');
mongoose.connect('mongodb://anuanushka:ScBN8FSeDWG9r3Vh@ac-ruarxii-shard-00-00.tshf6og.mongodb.net:27017,ac-ruarxii-shard-00-01.tshf6og.mongodb.net:27017,ac-ruarxii-shard-00-02.tshf6og.mongodb.net:27017/productDB?ssl=true&replicaSet=atlas-shresi-shard-0&authSource=admin&appName=Cluster0')
.then((res)=>
    {console.log("DB connected successsfully")
})
.catch(
    (err)=>{console.log("connection failed")}

)