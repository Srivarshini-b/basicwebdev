 //we have to prep  the POST and GEt routes
 //use of authorization header
 const express=require("express")
 const jwt=require("jsonwebtoken")
 const jwtpass="123456"

 const app=express()
 app.use(express.json());
 //in memory DB
 const ALL_USERS = [
    {
        username: "srivarshini01@gmail.com",
        password: "pass123",
        name: "Srivarshini Bondege"
    },
    {
        username: "rahul_dev@gmail.com",
        password: "rahul@123",
        name: "Rahul Sharma"
    },
    {
        username: "ananya_k@gmail.com",
        password: "ananya456",
        name: "Ananya Reddy"
    },
    {
        username: "vikram_iiita@gmail.com",
        password: "vikram789",
        name: "Vikram Singh"
    },
    {
        username: "megha_cs@gmail.com",
        password: "megha321",
        name: "Megha Patel"
    },
    {
        username: "arjun_codes@gmail.com",
        password: "arjun@007",
        name: "Arjun Verma"
    },
    {
        username: "kavya_ai@gmail.com",
        password: "kavya555",
        name: "Kavya Nair"
    },
    {
        username: "rohit_ml@gmail.com",
        password: "rohit999",
        name: "Rohit Gupta"
    },
    {
        username: "neha_tech@gmail.com",
        password: "neha@2024",
        name: "Neha Joshi"
    },
    {
        username: "sandeep@gmail.com",
        password: "sandeep111",
        name: "Sandeep Kumar"
    }
];

function userExists(username,password){
    //true if user present in the DB..else false
    for (let user of ALL_USERS) {
        if (user.username === username && user.password === password) {
            return true;
        }
    }
    return false;
}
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
app.listen(4100,()=>{
    console.log("port is open to use!")
})


