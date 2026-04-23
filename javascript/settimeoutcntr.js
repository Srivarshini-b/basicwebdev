///let us code the counter with settimeout
/*function cntr(now_secs,now_mins,now_hrs){
    while(true){
        setTimeout((now_secs,now_mins,now_hrs)=>{
            console.log(now_hrs+'::'+now_mins+'::'+now_secs);
        },1000);
        now_secs++;
        if(now_secs===60){
            now_secs=0;
            now_mins+=1;
        }
        if(now_mins===60){
            now_mins=0;
            now_hrs+=1;
        }
        if(now_hrs===24){
            now_hrs=0;
        }
    }
}*///===wrong code!
function cntr(now_secs,now_mins,now_hrs){
    setTimeout(()=>{
            console.log(now_hrs+'::'+now_mins+'::'+now_secs);
            now_secs++;
            if(now_secs===60){
                now_secs=0;
                now_mins+=1;
            }
            if(now_mins===60){
                now_mins=0;
                now_hrs+=1;
            }
            if(now_hrs===24){
                now_hrs=0;
            }
            cntr(now_secs,now_mins,now_hrs);
        },1000);
}


cntr(0,31,9);