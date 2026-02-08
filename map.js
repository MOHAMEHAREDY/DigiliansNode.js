// map() in Array
const numbers = [1,2,3,4,5];
const doubled = numbers.map(function(num){
    return num * 2;
});

console.log(numbers);
console.log(doubled);


const sum = numbers.map((arr) =>{
    return arr * 3;
});

console.log(sum);


// Map() in Object // const map = new Map();


// const fruitMap = new Map();
// fruitMap.set("Apple", 10);
// fruitMap.set("Banana", 10);
// fruitMap.set("Mango", 10);


const fruit = [
    ["Apple", 10],
    ["Banana", 10],
    ["Mango", 10]
];

const fruitsMap = new Map(fruit);

console.log(fruitsMap.get("Apple"));
