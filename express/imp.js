

// let us learn about the map,filter,arrow functions
//given an array ,give em back a new array in which every value is multiplied by 2
//[1,2,3,4,5]==>[2,4,6,8,10]

//using map
function transform(i){
    return i*2;
}
const arr=[1,2,3,4,5];
console.log(arr);
const ans=arr.map(transform);
console.log(arr);


console.log(ans);
//filter
//given an array give back the evne values

console.log("functionality of the filter:")
const newr=[1,2,3,4];
function transform2(i){
    if(i%2==0){
        return i;
    }
}
const even_ar=newr.filter(transform2);
console.log(even_ar);
//creation of the map fn that takes an array and a transform fn as input and returns the transformed array as output
const map=(arr,fn)=>{
    const transarr=[];
    for(let i=0;i<arr.length;i++){
        transarr.push(fn(arr[i]));

    }
    return transarr;

}
const ar=[3,4,5,6,7];
console.log(map(ar,transform));