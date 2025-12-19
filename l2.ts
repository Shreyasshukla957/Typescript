let num: number = 10;
num = 50;
console.log(num);
// num = "rohit"; //error dega

// type interference 
// yeh kya karta hain jaise javascript mein direct koi bhi datatype assign kr sakte hain variable ko bas variablename liko aur koi bhi datatype se initialize krdo ex: let a = 10 , toh yha 'a' ke andar 'number'  input h toh automatically uss datatype ka variable 'a' bn jaata hain ; yhi kaam typescript krta h agar hum dataype na btaye toh woh directly smajh jaayega ki kaunsa datatype assign h variable ko aur variable uss datatype ka bn jaayega 
// ex:- let num = 50; num ka datatype number hain
let val = "rohit";
// Although typescript ki speciality yeh hain ki hum datatype bta kar value initialize kr sakte hain
// ex:- let num:number = 50; yha humne pehle hi btadiya ki num ka dataype number h toh uske andar sirf number hi aasakta h

// let money;
 //OR
let money: any;

//yha sirf money declare kiya h na initialize na kisi datatype se declare toh agar money par hover krenge toh 'any' display krega matlab yeh ki ab yeh koi bhi datatype value accept kr sakte h jaise number , string , boolean , bigint, etc
money = "Raju"; //Or
money = 50;

// any vs unknown
// jaisa humne dekha 'any' kya hain woh koi bhi value accept kr sakta koi bhi datatype accept kr sakta h
// ex:- let money:any = "Shyam";
// ex:- let money:any = 50;
// 'unknown' bhi same kaam krta h
// ex:- let money:unknown = "Mohan";
// ex:- let money:unknown = 30;
//  bas differentiation yeh h 
// unknown ko jo input assign kroge uspar woh direct operations perform nahi kr sakta jabki 'any' koi bhi operations perform kr sakta h jo ki safe nahi hain.
// example

let paisa: any = "Ram";
let paisa2: unknown = "Ram";

// ab dono par uppercase wala operations lagate h

console.log(paisa.toUpperCase());
// console.log(paisa2.toUpperCase()); // error dega

// yha paisa2 error de rha h kyunki jaisa ki btaya h 'unknown' par hum direct koi bhi operations nahi laga sakte jab tak hum yeh define na krde ki kaunse datatype ka input unknown ko assign kiya gya h

// iske liye pehle btaye ki kya assign kiya h tabhi operations laga sakte h 'unknown' mein 
if (paisa2 === "String") {
    console.log(paisa2.toUpperCase());
}
// yha koi error nahi aayega kyun ki humne define kr diya hain ki unknown string datatype ka h , tabhi jaakar uspar .toUpperCase() wala operations lag paaya h.
// aur 'any' better option nahi h 'unknown' se isiliye kyunki maan lijiye 'paisa' variable jo any se declare hua h line31 par toh uske andar koi number datatype se initialize hota ho toh agar uspar .toUpperCase() wala operations lagate toh woh fatt jaata kyunki number par .toUpperCase() wala operation chlega nahi woh string par chalta h ; wahi unknown mein toh btana padta h pehle jaise 'paise2' mein btaya h , to agar hum bta denge unknown agar number datatype ka h tab uspar .toUpperCase wala operation perform nahi hoga aur agar string datatype ka h toh .toUpperCase wala operation perform hoga.

// Non primitive in T.S , explcitly btana padta h
let arr: number[] = [10, 20, 30, 40, 50];
console.log(arr);
let arr4: (string | number)[] = ["Ram", 30, 44, "shyam"];
arr4.push(10); // yeh push krne dega kyunki number h
//  arr4.push(true); //yha true push krne nahi dega kyunki true ek boolean datatype h aur humne explicitly boolean mention nahi kiya h number and string ke saath 

let arr5: (number | string | boolean)[] = [10, 20, "Raju","Ram", true,];

// Non primitive in J.S & T.S both apne aap compiler determine krleta h 
let arr1 = [10, 30, 40, 50];
let arr2 = ["Ram", 30, 44, "shyam"];

// Tuples
// tuples array hi hain jismein fixed number of elements hote h
// yha fixed size ke h jaise tup mein 1st number , 2nd string hain toh 2 elements aaye h respective chronology mein ; same tup2 mein bhi

let tup: (number | string)[] = [20, "raju"];
let tup2: (number | string | string)[] = [20, "raju", "shyamu"];

//

//1. Compiled (C, C++)
// Compiler pehle hi poore program ka binary file bana deta hai.
// Jab run karte ho → directly CPU machine code execute karta hai.
// Isliye super fast 🚀.
// Example: C, C++.
//  Compiled Language
// [ Source Code ] → [ Compiler ] → [ Full Machine Code File (EXE/OBJ) ] → Run



//2. Interpreted (Python, Old JS)
// Interpreter line by line source code ko padhta hai, aur turant us line ka equivalent machine code generate karke CPU ko bhej deta hai.
// Matlab binary banti hai, par poore program ke liye ek saath nahi, balki runtime par har line ke liye alag-alag.
// Isliye execution slow hota hai 🐢.
// Example: Python, Ruby, JS (purane time me).
// Interpreted Language
// [ Source Code ] → [ Interpreter ] → [ Machine Code (on the fly) ] → Run



//3. JIT (Java, Modern JS, C#)
// Pehle code ko bytecode banaya jata hai.
// Runtime par JIT compiler frequently used code ko machine code me convert kar deta hai.
// interpreter single time chalne wale code ko direct machine code mein convert kr deta hain aur baaki jo multiple time chalne wale hain unko bytecode
// uske baad bytecode ---> jit compiler ke pass jaata hain jo fatafat multiple time chalne wale code ko machine code mein convert krdeta hain 
//JavaScript ki platform independence mainly isliye hai kyunki iska engine (jaise V8) har platform pe consistent behavior ensure karta hai, aur frequently run hone wale code ke liye bytecode use karna performance enhance karta hai. Single-use code ko directly machine code me compile kiya jata hai, lekin overall design is tarah ka hai ki code har platform pe similar tarike se chale.
// Startup thoda slow, par execution fast (best of both worlds).
//  JIT (Just-In-Time)
// [ Source Code ] → [ Interpreter → Bytecode ] → [ JIT Compiler → Machine Code ] → Run ⚡

// T.S ko transpiler kehte h kyunki woh machine code mein nhi ulta Javascript mein convert hota hain toh na compiling na interpreting na jit use hota h woh 
// T.S -------> J.S mein convert hota h


// Objects
// yha typescript wale object mein meine mention nahi kiya hain ki object ke andar ka data kis type ka hain ex:- name:string , age:number , phnno:number , toh isko kaise pata chal rha hain ki yeh sab kaunse datatype ke hain , iska answer hain type interference , yeh automatically detect krleta hain bina btaye ki yeh sab kaunse datatype ke hain.

let obj = {
    name: "Shreyas",
    age: 19,
    phnno: 565645,
    
}

// typescript object jismein type mention krte hain hum.
// inline object bolte hain isko
let obj1:{name1:string , age1:number , gender1:string} = {
    name1:"Raju",
    age1:20,
    gender1:"Male",

}



let person : {name:String , age:number , bankbal:number}
person={
    name:"Shyam",
    age:20,
    bankbal:2000000000,
};


// Using type Allises
// pehle yaha customer ko 'type' se define kr diya hain , toh ab customer ke andar ke data ko type se assign kr diya jaayega 
// jaise 'type customer' ho gya toh ab customer ke andar ke data mein type declare kiya jaayega ki yeh kaunse type ke honge ex:- name:string , age:number , id:string 
type customer = {
    name:string,
    age:number,
    id:string,
}

// ab jab customer ko 'type' se define krke andar ke data ko datatype declare krdiya gya hain toh 
// ek naya object bnayagya c1 naam ka aur uske andar customer ke typeda bhej diya gya h toh isse yeh hoga jo customer ke data(ex:-name:string) ka datatype tha woh sab c1 ke andar chala jaayega aur c1 ke andar bhi wahi datatype use hoga.
let c1 : customer = {
    name:"Rohit",
    age:20,
    id:"sjnfjd",
}

// interface bhi same 'type' jaisa hi hota hain bas advantage yeh h uske pass ki humlog multiple interface bna sakte h same name ka ex:- interface admin , yha 2 interface admin hain aur plus point yeh hain ki dono merge ho gye h , aur dono ka data ek obj2 mein ek saath merge kradiya hain ex:- 1st admin se names , age , position + 2nd admin se id in dono ko obj2 ke andar daal diya h , jo 'type' mein nahi ho sakta hain aur ek dusra advantage h ki thoda jaldi compile hota h compared to type. 

interface admin{
    names:String,
    age:number,
    position:string,
};

interface admin{
    id:number,

}

let obj2: admin = {
    names:"Ram",
    age:14,
    position:"top",
    id:20320323,
}