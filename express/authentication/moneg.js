const mongoose=require("mongoose");
mongoose.connect("mongodb://localhost:27017");


const cat=mongoose.model('Cat',{name:String});
const kitty=new cat({
    name:'zilli'
});
kitty.save().then(()=>console.log("meoww"));
