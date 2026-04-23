//lengthof
function getlength(str){

    console.log("length: ",str.length);
}
getlength("hello    ");

// findindexof
function findindexof(str,target){
    console.log("index:",str.indexOf(target));
}
findindexof("Hello world world","world");

function findlastindexof(str,target){
    console.log("last index of :",str.lastIndexOf(target));
}
const str="hello world";
console.log(str.replace("hello","world"));

const value="hi my name is srivarshini";
const words=value.split(" ");
console.log(words);

///parseInt convert string to number
console.log(parseInt("45"));
console.log(parseInt("433px"));
console.log(parseInt("3.45"));

//pop==>pop_back of array
//shift ==>pop front element of the ARRY
//unshift == push some number in the front of thr arrayy!


function logThing(str){
    console.log(str);
}
const initialArray=[1,2,3,4];
initialArray.forEach(logThing);


///map,filter,find,sort

//classes
//let us make a animal class witht the name,legcount,speaks
class Animal{
    constructor(name,legCount,speaks){
        this.name=name;
        this.legCount=legCount;
        this.speaks=speaks;
    }
}
let dog =new Animal("doggie",4,"bow bow");
let cat=new Animal("catty",4,"meow meow");

console.log(dog.name);
//hw to print alll  the animals with legcount<=4
//something like this query


const beforeDate=new Date();
const beforeTImeinMS=beforeDate.getTime();
//ms form 1970 something
let a=0;
for(let i=0;i<1000000;i++){
    a+=i;
    

}
const afterTime=new Date();
const afterTimeMS=afterTime.getTime();
console.log("the time in milliseconds it took to execute the looop",afterTimeMS-beforeTImeinMS,"ms");

//JSON.parse
//JSON.stringify
//converting between the js object and the string
const user={
    name:"sri",
    age:19,
    "gender":"female"
}
console.log(user["name"]);