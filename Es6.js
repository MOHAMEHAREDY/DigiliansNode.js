// let person = {
//     name: "MOhamed",
//     age: 30,
//     jobTittle: "Deveolper"
// }

// // string literals
// console.log(`Preson Name " ${person.name}, his age is ${person.age}, and the Job Tittle is ${person.jobTittle}`);



// class Person {
//     constructor(name = "", age = 27) {
//         this.name = name;
//         this.age = age;
//     }

//     show() {
//         console.log(`My Name is ${this.name} And My Age is ${this.age}`);
//     }
// }

// let p1 = new Person("MM", 29);

// p1.show();


// class Employee extends Person{
//     #salary = 1000;
//     constructor(name, age, jobTittle){
        
//         super(name, age);
//         this.jobTittle= jobTittle;
        
//     }


//     show(){
//         super.show();
//         console.log(`My Name is ${this.name} and my age is ${this.age} and worked is a ${this.jobTittle}`);  
//     }

//     // Static Function 
//     static WhoAmI(){
//         console.log("Hello World"); // call the Function using name of the class 
//     }

//     get getSalaryBonus(){
//         return this.#salary*1.1;
//     } 
// }


// let p2 = new Employee("Ahmed", 80, "Deveolper");

// p2.show()

// Employee.WhoAmI();
// console.log(p2.getSalaryBonus);



// const Sum = (n1, n2) => n1 + n2;

// console.log(Sum(1,9));
 
// setTimeout(()=>{
//     console.log("Hello World");
// },1000);


//  let numArr=[20, 10, 5, 20, 4, 63, 52, 4];
//  let sorteArr = numArr.sort((a,b)=> b - a);
 //console.log(sorteArr);


//  let sayHello = (name)=> 'Hello ' + name;
 
//  //console.log(sayHello("Mohamed"));



//  let foundELem = numArr.find(elem=>elem>20);
//  console.log(foundELem);


//  let foundElams = numArr.filter(elem => elem > 20);   // will get Greter than 20
 
//  console.log(foundElams);
 

class person
{
    name = "";
    age = 0;
    constructor(name) {
        this.name = name;
        this.age = 0;


        setInterval(()=>{
            this.age++   
        },1000);
    }
}


let p1 = new person("Mohamed");

setTimeout(function(){
    console.log(p1.age);
    console.log(p1.name);
    

},4500);