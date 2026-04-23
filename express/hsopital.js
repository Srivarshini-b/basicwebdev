const express=require('express');
const app=express();

/*
request methods
in the analogy of the doctor and hospital system!

get ==>going for the consultation to get a checkup
post ==> going to get the new kidney inserted//inserting into the DB
put==>going to get a kidney replaced
delete==.going to remove kidney!
*/


app.listen(4000,()=>{
    console.log("port 4000 is live.");
})