
const fs=require("fs");
fs.writeFile("a.txt","this is meant to be written in the a.txt file",(err)=>{
    if(err)throw err;

}

);
/*//filesystem module

fs.readFile("a.txt","utf-8",function(err,data){
    console.log(data);
})
console.log("hi there");
let a=0;
for(let i=0;i<1000000;i++){
    a+=i;
}
console.log("hi there2");

//async function will be outputting afterr the completion of the full sync function 
*/
/*console.log("hi there");
*/setTimeout(()=>{
    console.log("from the inside async function")
},1000);
let a=0;
for(let i=0;i<100000;i++){
    a+=i;
}
console.log(a);

//promises are syntactical sugar(code more readable)
//no callbacks in promises


 
//method2 ==by callbacks

/*function readd(callback){
    fs.readFile("a.txt","utf-8",function(err,data){
        callback(data);
    })
}
function callback(data){
    console.log(data+"ugly way");
}
let b=0;
for(let i=0;i<10000;i++){
    b+=i;
}
readd(callback);
console.log("ugly way ",b);

//method1==by promises
function reads(){
    return new Promise(function(resolve){
        fs.readFile("a.txt","utf-8",function(err,data){
            resolve(data);
        })
    });
}
function log(data){
    console.log(data+"promises way");
}
console.log(reads());//sync
let a=0;
for(let i=0;i<100000;i++){
    a+=i;
}
reads().then(log);//async
console.log(a);

var d=new Promise(function(f){

});*/

//async await
//let us see how the normal syntax differs the async await
//normal syntax
function AsyncFunction(){
    let p=new Promise(function(resolve){
        resolve("hi there");
    })
    return p;
}
function main1(){
    AsyncFunction().then(function(value){
        console.log(value);
    })
}
main1();
console.log("hi there out of function");
 

//async/await function
function AsyncAwaitFucntion(){
    let p=new Promise(function(resolve){
        setTimeout(()=>{
            resolve("hello!")
        },3000);
    })
    return p;
}
async function main2(){
    const value=await AsyncAwaitFucntion();
    console.log("inside the async function")
    console.log(value);
}
main2()
console.log("async after")
