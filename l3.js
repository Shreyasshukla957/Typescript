"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const obj = {
    name: 'Rohit',
    age: 20,
    gender: "Male",
    aadhar: 12323, //yeh optional h , hum chahe toh daal sakte h warna nahi daalenge toh bhi chlega lekin baaki sab daalna padega.
};
// Partial :- iss example ke dwara dekh sakte h ki partial yeh krta hain ki obj2 mein jaruri nahi h 'interface customer' ke saare keys[name,age,balance] use kre jitna chahye utne keys use kr sakte h jaise sirf [name] yaa sirf [name , age] yaa sab[ name , age , balance] matlab optionality available hain 'partial' feature mein iss wajah se  error bhi nahi deta.
const obj2 = {
    name: "Rohit",
    balance: 210,
    // meine yha age nahi likha phir bhi koi error nahi diya
};
// Required :- iss example ke dwara dekh sakte h ki required yeh krta hain ki obj2 mein compulsory'interface customer' ke saare keys[name,age,balance] use krna padega warna error display krega.
const obj3 = {
    name: "Shreyas",
    balance: 2332323,
    age: 21,
    // inemein se ek bhi agar erase krdiya toh error dedega , yeh sab keys customer mein hain toh sab yha bhi present hone chahiye 
};
// Readonly :- iss example ke dwara dekh sakte h ki readonly mein sirf keys/property ko read krsakte h rewrite nahi kr sakte hain ex:- obj4.name = "Shyam" krenge toh error dikhayega kyunki sirf read kr sakte h aur ismein bhi required ki tarah sab property jaha se laa rhe h 'customer' sab likhna padega.
const obj4 = {
    name: "Ram",
    balance: 1334323,
    age: 14,
};
;
const arr = [{ name: "Shreyas", age: 20, year: 2025, place: "Mumbai", Degree: "Bachelors", Placement: 230303030 }]; //yeh sahi tareeka h 
// dono interface use kiya h arr1 mein toh '|' is symbol ka matlab yha yeh hain ki jaise pehle index par first object ke andar sirf interface array ke key hain aur dusre index ke andar dusre object ke andar sirf interface array2 ke property h, yha par iss symbol '|' matlab h ki ek object jo kisi index par h ek hi interface ke property ko use krsakte h naa ki maanlo ex:- yeh third index h arr1 ka iske andar array aur array2 dono ke property nahi daal sakte saath mein error dega
//  {name:"Shreyas",age:20,year:2025,place:"Mumbai",Degree:"Bachelors",Placement:230303030,phnno:20323,id:32323,aadhar:"ADWDS",panno:"ADFSFA}
const arr1 = [{ name: "Shreyas", age: 20, year: 2025, place: "Mumbai", Degree: "Bachelors", Placement: 230303030 }, { phnno: 20323, id: 32323, aadhar: "ADWDS", panno: "ADFSFA" }];
;
const arrs = [{ name: "Shreyas" }, { age: 20 }, { year: 2025 }, { place: "Mumbai" }, { Degree: "Bachelors" }, { Placement: 230303030 }];
// yaa partial krke bhi use krsakte h 
const arrs1 = [
    { name: "Shreyas" },
    { age: 20 },
    { year: 2025 },
    { place: "Mumbai" },
    { Degree: "Bachelors" },
    { Placement: 230303030 }
];
// function in TypeScript
// yha humne 'a' jo parameter mein h uska type btaya h kyunki agar nahi btate toh woh anytype ka assume krega aur humne return type bhi btaya hain (:number) ki number type ka h
function greet(a) {
    console.log(a);
    return a + 5;
}
console.log(greet(10)); //yha se sirf number hi argument mein bhej sakte h kyunki waha parameter mein btadiya gya h ki  number type recive hoga argument se.
function meet(msg, val) {
    console.log(msg);
    console.log(val);
}
console.log(meet("Shreyas", 293892));
// Optional Parameter
// '?' yeh optional symbol k liye use hota h yeh use krne par bina argument wala bhi use krsakte h function call.
function GATE(person) {
    console.log(person || "Ram");
}
GATE("Rohit"); //argument ke saath call kroge toh argument value "Rohit" print krdega
GATE(); //agar bina argument ke call kroge toh "Ram" print krdega
// Default Parameter
function MAT(dom = 12) {
    console.log(dom);
}
MAT(10);
MAT();
// arrow function
// :number return type hoga na
const sum = (a, b) => a + b;
console.log(sum(15, 16));
// callback function
// callback function ka return kuch nahi ho rha h isiliye 'void' hain aur callback ka type btana padega mtlab callback ke andar ka parameter ka type toh yha amount:number type ka h toh btadiya
//  callback:(amount:number) => void , void return type btata h toh kuch return nahi ho rha h isiliye void.
function place(order, callback) {
    const amount = order + 10;
    callback(amount);
}
place(10, (amount) => {
    console.log(amount);
});
//Rest paramter :- collect the rest 
function total(...arr) {
    let ans = 0;
    arr.forEach((val) => {
        let ans1 = ans + val;
        console.log(ans1);
    });
}
total(1, 2, 3, 23, 235, 5, 7, 8, 78, 8);
