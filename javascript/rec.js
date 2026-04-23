function cntr(now_secs, now_mins, now_hrs) {
    setTimeout(() => {
        console.log(now_hrs + "::" + now_mins + "::" + now_secs);

        now_secs++;

        if (now_secs === 60) {
            now_secs = 0;
            now_mins++;
        }

        if (now_mins === 60) {
            now_mins = 0;
            now_hrs++;
        }

        if (now_hrs === 24) {
            now_hrs = 0;
        }

        cntr(now_secs, now_mins, now_hrs); // recursive call
    }, 1000);
}

cntr(0, 31, 9);
