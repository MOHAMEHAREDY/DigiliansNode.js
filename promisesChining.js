// function Step1() {
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             resolve("Step 1 Done");
//         }, 1000);
//     });
// }

// function Step2(dataFromStep1) {
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             resolve(dataFromStep1 + " → Step 2 Done");
//         }, 1000);
//     });
// }

// function Step3(dataFromStep2) {
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             resolve(dataFromStep2 + " → Step 3 Done");
//         }, 1000);
//     });
// }

// Step1()
//     .then((result1) => {
//         console.log(result1);
//         return Step2(result1);
//     })
//     .then((result2) => {
//         console.log(result2);
//         return Step3(result2);
//     })
//     .then((finalResult) => {
//         console.log(finalResult);
//     })
//     .catch((error) => {
//         console.log("Error:", error);
//     });

function chiningPromise(){
    return new Promise((res, rej)=>{
        setTimeout(()=>{
            res("Done Chinning!");
            
        },3000)
    })
};

chiningPromise()
    .then((mag)=>{
        console.log(mag);
        return  "Morning....."
    })
    .then((mag)=>{
        console.log(mag);
        return "Evening ...."
    })
    .then((mag)=>{
        console.log(mag);
        return "Afternoon ...."
    })
        .catch((error)=>{
        console.log(error);
        
    });
    
