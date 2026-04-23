const express=require("express")
const zod=require("zod")
const app=express()
 app.use(express.json())


 function validateInput(obj){
    const schema=zod.object({
        email:zod.string().email(),
        password:zod.string().min(8)
    })
    const response=schema.safeParse(obj);
    console.log(response);
    return response;
 }

 app.post("/login",function(req,res){
    const input=req.body;

    const response=validateInput(req.body);
    if(!response.success){
        res.json({
            msg:"your inputs are not in the format!"
        })
        return ;
    }
    else{
        res.json({
            msg:"successsfull login!"

        })
    }
 })

 app.listen(3500,()=>{
    console.log("your network is active!")
 })


