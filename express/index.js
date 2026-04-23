///express is used to create http server
const express=require("express");
const app=express();
//let us add the routes

function sum(n){
    let ans=0;
    for(let i=1;i<=n;i++){
        ans+=i;
    }
    return ans;
}
app.get('/',function(req,res){
    res.send("heLLOO");
})
///localhost:3019/find?n=3
//from the question mark all are the query parameters

app.get("/find",function(req,res){
    const n=req.query.n;
    let ans=sum(n);
    console.log("sum is "+ans);
    res.send(ans.toString());//required to sedn it into the string

})


app.listen(3019,()=>{
    console.log("port 3019 is live!")
});
