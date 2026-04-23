//sync--seuential
//async-->paralleel..multiple things are context switching with each other


function findsum(n){
    let ans=0;
    for(let i=0;i<n;i++){
        ans+=i;
    }
    return ans;
}
function findsumtill1000(n){
   let m=findsum(1000);
   console.log(m);
}


//busy waiting
function syncsleep(){
     let a=1;
     for(let i=0;i<10000000000;i++){ 
        a+=i;
     }
     console.log(a);
}
syncsleep();
//setTimeout(findsumtill1000,5000);-->this is a inbuild javascript async function!

console.log("hello world");



//async functions
/*
fs.readFile
Fetch
setTimeout

*/

