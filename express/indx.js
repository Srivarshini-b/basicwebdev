const express=require('express')
const  bodyParser=require('body-parser')
const app=express()
const port=3000

//works to do .
//simple server in c fromscrath
//create todo application where u storedata in a file
app.get('/',(req,res)=>{
    res.send('hello there');
})

//middleware
app.use(bodyParser.json());
//now it can access the req.body!


/*
app.get('/',(req,res)=>{
    console.log(req.body);///this gives undefined
    as the express cant access the body 
    new library need to be installed -->body-parser


    })
*/
app.post('/getbody',(req,res)=>{
    
})
app.listen(port,()=>{
    console.log(`serve is running on the ${port}`);

});