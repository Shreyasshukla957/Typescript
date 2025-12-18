"use strict";
// Why to learn and use TS rather than JS.
// No type safety in JS → variables can change type, causing runtime bugs.
// let x = "Hello";
// x = 42; // JS allows this
// console.log(x + 10); // 4210 instead of throwing an error
Object.defineProperty(exports, "__esModule", { value: true });
// Hard to maintain large projects → tracking types and object structures is difficult.
// 2️⃣ Hard to maintain large projects → tracking types and object structures
// function getUserInfo(user) {
//   return user.name.toUpperCase();
// }
// const user1 = { name: "Shiv" };
// const user2 = { username: "Parvati" }; // typo
// console.log(getUserInfo(user2)); 
// // Runtime error: cannot read property 'toUpperCase' of undefined
// Poor IDE support & collaboration → fewer autocompletes, refactoring issues, runtime errors.
// const person = { firstName: "Shiv", age: 22 };
// console.log(person.firstnme); // typo not detected → undefined
// let obj = {
//     name:"Raju",
//     id:234434,
// }
// console.log(obj.shr); shr jaisi koi bhi property nahi h obj mein , yahi js mein undefined deta , aur ts mein error de rha h woh bhi likhte samay mein
// TypeScript mein aap javascript likh sakte ho bas isko aisa samjho typescript superset h aur uske andar javascript aata h jo typescript ka subset hain 
// typescript ka fayda yeh hain ki hum datatype define krsakte h ex:- kaunse datatype ka variable bnana hain jaise (let a:number) toh ab 'a' number type ka variable ban gya hain jo ki 'JS' mein nahi krna padta tha aur iska yeh bhi fayda hain ki hum TS mein agar 'a' ko rewrite krke string value daale uske andar jabki woh number se declare kiya hain  toh woh tabhi error btadeta hain  aur agar hum ex:- 'Z' naam ki company mein kaam kr rhe hain jismein 'JS' ka ES2016 version mein code kiya jaa rha hain aur mein 'JS' mein code kr rha hu aur  maanlo usmein bigint use krliya  toh woh code fatt jaayega kyun ki es2016 mein bigint ka concept hi nahi tha toh isiliye TS mein code krne se hum uss 'JS' ke es2016 mein convert krsakte hain jismein hum chahte hain 
let a = 10;
let b = "Name";
let c = true;
let d = 1111111111111n;
let n = null;
let u = undefined;
// a = "Radhe Radhe"; //code likhte samay hi bta diya ki 'a' mein ek number type assigned hain aur yha string value de rhe hain , yha typescript mein yeh galat hain isiliye error diya hain par 'JS' mein chalta h.
// Number let a:number = 10;
// String let b:string = "Name";
// Boolean let c:boolean = true;
// Bigint let d:bigint = 1111111111111n;
// null let n :null = null;
// undefined let u:undefined=undefined;
// tsc --watch 
//  ek command hota h jo automatically 'TS' ko 'JS' mein convert krdeta h without baar baar typeing 'tsc' in terminal , bahar aane ke liye ctrl + C 
// Code runner vs ts-node vs tsc
// Code Runner: VSCode ka extension hai jo kai programming languages mein chalta h aur path fetch krta h directly aur uss path ke file ko ts node ko deta h compile krne ke  liye
// ts-node: Node.js ke liye ek npm package hai jo TypeScript files ko on-the-fly compile karke bina JavaScript file banaye directly run karta hai.
// tsc: TypeScript compiler hai jo .ts files ko .js files mein convert (compile) karta hai, jise baad mein Node.js ya browser mein run kiya ja sakta hai.
const login = 123456;
