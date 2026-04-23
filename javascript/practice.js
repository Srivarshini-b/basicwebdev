 console.log("hello world!"); 
 //simple primitives-->variables,datatypes,if/else,loops
  //for loops
  let answer=0;
  for(let i=0;i<=100;i++){
    answer=answer+i;
  }
  //complex primitives--> arrays,objects,functions
  const ages=[21,22,23,34];
  for(let i=0;i<ages.length;i++){
    if(ages[i]%2==0){
        console.log(ages[i]);
    }
  }
  const user1={//object
    firstName:"sri",
    gender:"female"
  }
  console.log(user1["firstName"]);
  //array of objects
  const allusers=[{
    firstName:"sri",
    gender:"female"
  },
{
    firstName:"sri",
    gender:"female"
}];
for(let i=0;i<allusers.length;i++){
    console.log(allusers[i]["firstName"]);
}
function sayhello(){
  console.log("hello!");
}
setTimeout(sayhello,2*10);
//setInterval(sayhello,1*100);