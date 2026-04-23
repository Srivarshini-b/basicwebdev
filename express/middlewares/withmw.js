const express=require("express");
const zod=require("zod");
const app=express();


const schema=zod.array(zod.number());
/*
{
    email:string=>email
    password:atleast 6 letters
    country:"IN","US"
}
*/ 
//for this abvoe structure
const schema1=zod.object({
    email:zod.string(),
    password:zod.string(),
    country:z.literal("IN").or(z.literal("US")),
    
})




app.use(express.json());//use==.when that midddleware is used in all the routes

app.post("/health",function(req,res){
    const kidneys=req.body.kidneys;
    const response=schema.safeParse(kidneys);
    res.send({
        response
    })
})
/*function userMiddleware(req,res,next){
    
    const username=req.headers.username;
    const password=req.headers.password;
    if(username!="sri" && password!="pass"){
        res.status(403).json({
            msg:"incorrect inputs",
        });
    }
    else{
        next();
    }
}

function kidneyMiddleware(req,res,next){
    const kidneyId=req.query.kidneyId;
    
    if(kidneyId!=1 && kidneyId!=2){
        res.status(403).json({
            msg:"input is wrong!",
        })
    }
    else{
        next();
    }
}

// let us see the input validation
app.use(express.json())
app.post("/health-checkup",function(req,res){
    const kidneys=req.body.kidneys;
    const kidneylength=kidneys.length;
    res.send("your kidney length is  "+ kidneylength);
})
app.get('/health-checkup',userMiddleware,kidneyMiddleware,function(req,res){
   
   
    res.send("your heart is healthy!");
});

//global catches
app.use(function(err,req,res,next){
    res.send("some server errrrror");
})


///for input validation===>use Zod*/

app.listen(3100,()=>{console.log("network is active")});