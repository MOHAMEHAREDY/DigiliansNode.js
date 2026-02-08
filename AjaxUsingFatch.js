// fatch("https://jsonplaceholder.typicode.com/users")
// .then((Response) => Response.json())
// .then(users => {
//     users.forEach((user) => {
//         console.log(user.name);
//     });
// }).catch((error) => {
//     console.error("Error fetching data:", error);
// })


// async function getData() {
//   try {
//     let response = await fetch("https://jsonplaceholder.typicode.com/users");
//     let data = await response.json();
//     console.log(data);
//   } catch (error) {
//     console.log(error);
//   }
// }

// getData();


fatch("https://jsonplaceholder.typicode.com/users/", {
    method: "POST",
    headers: {
        "Content-Type": "application/json"
    },
    body: JSON.stringify({
        name: "Hello World",
        body: "This is a test post request",
        userId: 1
    })
})
.then(res => res.json())
.then(data => console.log(data))
.catch(err => console.log(err));