class person{
    constructor(name){
        this.name = name;
    }
}

class Employee extends person{
    constructor(name, jobTitle){
        super(name);
        this.jobTitle = jobTitle;
    }
}


class Student extends person{
    constructor(name, grade){
        super(name);
        this.grade = grade;
    }
}

let sayHiMixin = {
    sayHi() {
        console.log(`Hello ${this.name}`);
    },
    sayBye() {
        console.log(`Bye ${this.name}`);
    }
};


Object.assign(Employee.prototype,sayHiMixin);
Object.assign(Student.prototype,sayHiMixin);

let e1 = new Employee("Mohamed", "Deveolper");
let s1 = new Student("Ahemd", 100)

e1.sayHi();
e1.sayBye();

s1.sayHi();
s1.sayBye();