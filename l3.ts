interface Person{
    name:string,
    age:number,
    gender:string,
    aadhar?:number,//question 'mark' symbol isko optional bna deta h

}

const obj:Person = {
    name:'Rohit',
    age:20,
    gender:"Male",
    aadhar:12323, //yeh optional h , hum chahe toh daal sakte h warna nahi daalenge toh bhi chlega lekin baaki sab daalna padega.
}

// Latest Example

interface customer{
    name:String,
    age:number,
    balance:number,
}

// Partial :- iss example ke dwara dekh sakte h ki partial yeh krta hain ki obj2 mein jaruri nahi h 'interface customer' ke saare keys[name,age,balance] use kre jitna chahye utne keys use kr sakte h jaise sirf [name] yaa sirf [name , age] yaa sab[ name , age , balance] matlab optionality available hain 'partial' feature mein iss wajah se  error bhi nahi deta.
const obj2:Partial<customer> = {

    name:"Rohit",
    balance:210,
    // meine yha age nahi likha phir bhi koi error nahi diya
}



// Required :- iss example ke dwara dekh sakte h ki required yeh krta hain ki obj2 mein compulsory'interface customer' ke saare keys[name,age,balance] use krna padega warna error display krega.
const obj3:Required<customer> = {
    name:"Shreyas",
    balance:2332323,
    age:21,
    // inemein se ek bhi agar erase krdiya toh error dedega , yeh sab keys customer mein hain toh sab yha bhi present hone chahiye 
}



// Readonly :- iss example ke dwara dekh sakte h ki readonly mein sirf keys/property ko read krsakte h rewrite nahi kr sakte hain ex:- obj4.name = "Shyam" krenge toh error dikhayega kyunki sirf read kr sakte h aur ismein bhi required ki tarah sab property jaha se laa rhe h 'customer' sab likhna padega.

const obj4:Readonly<customer> = {
    name:"Ram",
    balance:1334323,
    age:14,

}

// obj4.name="Shyam" error dega no rewrite only can be readed


// array of Objects

// const arr = [{name:"Shreyas",age:20},{year:2025,place:"Mumbai"},{Degree:"Bachelors",Placement:230303030}]; //yeh ek tareeka hain par best way nahi kyunki messy hain

interface array {
    name:string,
    age:number,
    year:number,
    place:string,
    Degree:string,
    Placement:number,
};

interface array2{
    phnno:number,
    id:number,
    aadhar:string,
    panno: string

}

const arr:array[] = [{name:"Shreyas",age:20,year:2025,place:"Mumbai",Degree:"Bachelors",Placement:230303030}]; //yeh sahi tareeka h 


// dono interface use kiya h arr1 mein toh '|' is symbol ka matlab yha yeh hain ki jaise pehle index par first object ke andar sirf interface array ke key hain aur dusre index ke andar dusre object ke andar sirf interface array2 ke property h, yha par iss symbol '|' matlab h ki ek object jo kisi index par h ek hi interface ke property ko use krsakte h naa ki maanlo ex:- yeh third index h arr1 ka iske andar array aur array2 dono ke property nahi daal sakte saath mein error dega
//  {name:"Shreyas",age:20,year:2025,place:"Mumbai",Degree:"Bachelors",Placement:230303030,phnno:20323,id:32323,aadhar:"ADWDS",panno:"ADFSFA}


const arr1:(array|array2)[]=[{name:"Shreyas",age:20,year:2025,place:"Mumbai",Degree:"Bachelors",Placement:230303030} , {phnno:20323,id:32323,aadhar:"ADWDS",panno:"ADFSFA"}];

// yeh galat tareeka hain kyunki 'arr' mein  alag alag object mein [key/property] rakhe hain aur 'interface array' mein woh ek object ke andar h  
// const arr: array[] = [{ name: "Shreyas" },{ age: 20 },{ year: 2025 },{ place: "Mumbai" },{ Degree: "Bachelors" },{ Placement: 230303030 }];

// ab hum chahe toh arr ke andar properties ko alag alag object mein kr sakte h lekin yaha ek cheez krna padega humare 'interface array' define krte time sabko optional banana padega taaki ek object mein ek property daale arr mein toh chale

interface arrays {
    name?:string,
    age?:number,
    year?:number,
    place?:string,
    Degree?:string,
    Placement?:number,
};

const arrs: arrays[] = [{ name: "Shreyas" },{ age: 20 },{ year: 2025 },{ place: "Mumbai" },{ Degree: "Bachelors" },{ Placement: 230303030 }];

// yaa partial krke bhi use krsakte h 

const arrs1: Partial<array>[] = [
  { name: "Shreyas" },
  { age: 20 },
  { year: 2025 },
  { place: "Mumbai" },
  { Degree: "Bachelors" },
  { Placement: 230303030 }
];


// function in TypeScript

// yha humne 'a' jo parameter mein h uska type btaya h kyunki agar nahi btate toh woh anytype ka assume krega aur humne return type bhi btaya hain (:number) ki number type ka h
function greet(a:number):number{
    console.log(a);
    return a+5;
}

console.log(greet(10));  //yha se sirf number hi argument mein bhej sakte h kyunki waha parameter mein btadiya gya h ki  number type recive hoga argument se.

function meet(msg:String,val:number):void{
    console.log(msg);
    console.log(val);
}

console.log(meet("Shreyas",293892));


// Optional Parameter
// '?' yeh optional symbol k liye use hota h yeh use krne par bina argument wala bhi use krsakte h function call.
function GATE (person?:string){
    console.log(person||"Ram");
}

GATE("Rohit");//argument ke saath call kroge toh argument value "Rohit" print krdega
GATE();//agar bina argument ke call kroge toh "Ram" print krdega


// Default Parameter

function MAT (dom:number = 12){
    console.log(dom);
}

MAT(10);
MAT();

// arrow function
// :number return type hoga na
const sum = (a:number,b:number):number => a+b;
    
console.log(sum(15,16)); 

// callback function
// callback function ka return kuch nahi ho rha h isiliye 'void' hain aur callback ka type btana padega mtlab callback ke andar ka parameter ka type toh yha amount:number type ka h toh btadiya
//  callback:(amount:number) => void , void return type btata h toh kuch return nahi ho rha h isiliye void.
function place (order:number,callback:(amount:number)=> void):void{

    const amount:number = order+10; 
    callback(amount);

}


place(10,(amount)=>{
    console.log(amount);
});



//Rest paramter :- collect the rest 

function total(...arr:number[]){

    let ans:number = 0;
    arr.forEach((val:number)=>{
        let ans1:number = ans + val;
        console.log(ans1);
    })

}

total(1,2,3,23,235,5,7,8,78,8);




