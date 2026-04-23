function counter(now_secs,now_mins,now_hrs){
    setInterval(()=>{
        now_secs++;
        if(now_secs===60){
            now_mins+=1;
            now_secs=0;
        }
        if(now_mins===60){
            now_mins=0;
            now_hrs+=1;
        }
        if(now_hrs===24){
            now_hrs=0;
        }
        console.log(now_hrs+"::" + now_mins+ "::" +now_secs);
    },1000);
    
}
counter(9,12,0);
