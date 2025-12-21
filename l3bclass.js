"use strict";
// classes in T.S
// class ek blueprint h jo structure ya plan define krta h aur ussi blueprint ko use krke multiple object bna lete h.
Object.defineProperty(exports, "__esModule", { value: true });
class Person {
    name;
    age;
    //constructor ke parameter(n1,n2) jo h woh obj1 mein jo daale hue new Person ke argument h (Rohit,20) unko access krte h , ekdum function defination ke (parameter) aur calling ke (argument) 
    constructor(n1, n2) {
        this.name = n1; //'this' yha par jiss class mein hain ussi ke object point krta h matlab 'this' ---> obj1 , obj2 ko point kr rha h toh yeh ek tarah se 'person.name' = n1; hain
        this.age = n2;
    }
    greet() {
        console.log(`Hii${this.name}`);
    }
}
const obj1 = new Person("Rohit", 20);
const obj2 = new Person("Raju", 30);
console.log(obj1);
console.log(obj2);
console.log(obj1.name); //jaise name ka access le rhe h obj1.name
obj1.greet(); //waise hi function ko bhi access kr rhe h obj1.greet()
// public , private , protected
class customer {
    // public ka matlab yeh data jo class mein define hui hain woh class ke bahar bhi access ho sakte h
    names;
    // private ka matlab class ke andar jis data ko private assign kiya h woh sirf class ke andar hi accessible hain naa ki class customer ke bahar
    agee;
    balancee;
    constructor(names1, agee1, balancee1) {
        this.names = names1;
        this.agee = agee1;
        this.balancee = balancee1;
        // console.log(this.agee);
    }
    // class mein sirf declaration aur intialzation allowed h aur constructor yaa method(function) use kr skte h lekin print nahi krasakte agar print krana bhi h toh method(function) ke andar krana hoga ex:-
    // console.log(this.age);//error dega
    // another way
    aged() {
        console.log(this.agee); //yeh allowed h
        return this.agee;
    }
}
const P1 = new customer("DeepakDogla", 20, 20202020);
console.log(P1.names); //public assign kiya gya h names ko iss wajah se class customer ke bahar bhi P1.names acces ho rha h aur print bhi ho rha h.
// Private aur protected isiliye class ke bahar access nahi dete h taaki hum koi accidental changes na kre.
// console.log(P1.agee);//private hone ke wajah se error dediya kyunki aap class customer ke bahar access krne ki koshish kr rhe hain
// console.log(P1.balancee);protected hone ke wajah se error dediya kyunki aap class customer ke bahar access krne ki koshish kr rhe hain
// bahar acces krne ka tareek hain 
console.log(P1.aged()); //yeh bhi tabhi tk accessible h jab tak aged(method) 'public' h jaise hi private/protected hua yeh bhi access nahi ho paayega
class Employee extends customer {
    salary;
    constructor(salary, names, agee, balancee) {
        super(names, agee, balancee);
        this.salary = salary;
    }
}
const E1 = new Employee(1032930, "raju", 23, 3233);
console.log(E1);
const obj0 = {
    name: "RAJU",
    age: 20,
    salary: 2333223,
    id: 383944,
};
