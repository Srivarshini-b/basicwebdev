//let us create a clock
/*function clock(now_hr,now_min,now_sec){
    setInterval(setsecs,1000);
    if(now_min==60){
        now_min=0;
        now_hr++;
    }
    if(now_hr==24){
        now_hr=0;
    }
    
    return [now_hr,now_min,now_sec];


}
function setsecs(now_sec,now_min){
    if(now_sec<60)now_sec++;
    else{
        now_sec=0;
        now_min++;
    }
}
let arr=clock(11,39,11);
for(let i=0;i<arr.length;i++){
    console.log(arr[i]);
}*/

function clock(now_hr, now_min, now_sec) {

    setInterval(() => {

        now_sec++;

        if (now_sec === 60) {
            now_sec = 0;
            now_min++;
        }

        if (now_min === 60) {
            now_min = 0;
            now_hr++;
        }

        if (now_hr === 24) {
            now_hr = 0;
        }

        console.log(now_hr + ":" + now_min + ":" + now_sec);

    }, 1000);
}

clock(15, 59, 59);
