

function proValidation() {
        return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log("Time task finished...");

            const success = true;

            if (success) {
                resolve("Operation Succeeded!");
                console.log("In resolve...");
                
            } else {
                reject("Operation Failed!");
                console.log("In rejecte...");
            }

        }, 3000);
    });

    // return myPromiseMsg;
};


// Without Promises
// proValidation();
// console.log("Task Finshed..");



proValidation().then((result) => {
        console.log(result);
    })
    .catch((error) => {
        console.log(error);
    });
