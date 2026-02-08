var Person = "Mohamed";
console.log("Hello, " + Person + "!");


const name = ["Mohamed", "Ali", "Sara", "Lina"];

for(let i = 0; i < name.length; i++){
  console.log("Hello, " + name[i] + "!");
};


name.forEach((name) => {
    console.log("Hello, " + name + "!");
});

const x = [1,2];
const y = x;
x[0] = 30;
console.log(y);
console.log(x);

console.log('a' - 5);
 var i = 7;
 i += 1;
 i += 2;

 console.log(i);

 var place = "Egypt";


 if(place == "World"){
  console.log("Gold");
 }else if(place == "Sucand"){
  console.log("Silver");
 }else if(place == "Egypt"){
  console.log("Bronze");
 }else{
  console.log("No Medal");
 }