const express=require("express");
const jwt=require("jsonwebtoken");
const mongoose=require("mongoose");
const jwtpass="12345667";
mongoose.connect("mongodb://localhost:27017");

const user=mongoose.model("User",{
    name:String,
    username:String,
    password:String

});

const app=express();
app.use(express.json());
const ALL_USERS=[];


function userExists(username,password){
    //true if user present in the DB..else false
    for (let user of ALL_USERS) {
        if (user.username === username && user.password === password) {
            return true;
        }
    }
    return false;
}

app.post("/signup",function(req,res){

});
app.post("/signin",function(req,res){
    const username=req.body.username;
    const password=req.body.password;
    if(!userExists(username,password)){
        return res.json(403).json({
            msg:"user doesnot exist in your DB"
        })
    }
    var token=jwt.sign({username:username},jwtpass);
    return res.json({
        token,
    })
});

app.get("/users",(req,res)=>{
    const token=req.headers.authorization;
    try{

        const decoded=jwt.verify(token,jwtpass);
        const username=decoded.username;
        res.json({
            users:ALL_USERS.fiter(function(value){
                if(value.username==username){
                    return false;
                }
                else{
                    return true;
                }
            })
        })
        
    }
    catch{
        res.json(403).json({
            msg:"invalid token"
        })

    }
});
app.listen(4300,()=>{
    console.log("port is open to use!")
})


