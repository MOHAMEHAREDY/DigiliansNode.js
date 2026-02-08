// Async code.

console.log("Start");

setTimeout(()=>{
    console.log("This runs later");
    
},2000);

console.log("End");

function ScheduledMsg(Msg, timeInSec) {
    setTimeout(() => {
        console.log(Msg);
    
    }, timeInSec * 1000);
}

ScheduledMsg("Hello", 3);

// Sync Code.

function ScheduledMsg(Msg, timeInSec, callback) {
    setTimeout(() => {
        console.log(Msg);
        callback();
    }, timeInSec * 1000);
}

ScheduledMsg("Hello", 3, ()=>{
    console.log("The task finished...");
});





