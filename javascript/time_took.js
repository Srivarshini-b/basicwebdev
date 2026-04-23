/*
Write a function that calculates the time (in seconds) it takes for the JS code to calculate sum from 1 to n, given n as the input.
Try running it for
1. Sum from 1-100
2. Sum from 1-100000
3. Sum from 1-1000000000
Hint - use Date class exposed in JS
There is no automated test for this one, this is more for you to understand time goes up as computation goes up
*/

/*function calculateTime(n) {
    let now = new Date();

    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();
    let sum=0;
    for(let i=1;i<=n;i++)sum+=i;
    let time_now=new Date();
    let new_hrs=time_now.getHours();
    let new_mins=time_now.getMinutes();
    let new_sec=time_now.getSeconds();
     let time_took=0;
     if(new_sec-seconds<0){
      time_took+=new_sec-seconds+60;
        new_mins--;
     }
     else{
      time_took+=new_sec-seconds;
     }
     if(new_mins-minutes<0){
      time_took+=new_mins-minutes+60;
        new_hrs--;
     }
     else{
      time_took+=(new_mins-minutes)*60;
     }
   time_took+=(new_hrs-hours)*3600;
     



    return time_took;
}
let time_took=calculateTime(10000000000000);
console.log(time_took);*/
function calculateTime(n) {
    let start = Date.now();   // start time

    let sum = 0;
    for (let i = 1; i <= n; i++) {
        sum += i;
    }

    let end = Date.now();     // end time

    return (end - start) / 1000;   // convert ms → seconds
}

console.log("Time for 100       :", calculateTime(100));
console.log("Time for 100000    :", calculateTime(100000));
console.log("Time for 100000000 :", calculateTime(100000000));
