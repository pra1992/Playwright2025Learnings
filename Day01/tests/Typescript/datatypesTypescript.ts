//variable declaration
let firstName : string ="Prasanth";
console.log(firstName);

//Datatype any
let data : any ="prasanth";
data = true;
data = 205;
console.log("The demo for any datatype is " + " " + data);

//Datatype unknown
let value : unknown;
value =76;
value = "typescript";
if(typeof value === "string"){
    console.log(value.toUpperCase());
}

//Explicit type inference
let max : number = 500;
console.log("Explicit type inference" + " " + max);

//implicit type inference, where ts engine will recognise the datatype. After this inference we cannot change the type of value, whereas Javascript will allow
let alias = "ubo";
alias = "AS400";
console.log("implicit type inference is " + " " + alias);

//explicit type annotation in function
function addition (x:number,y:number):number{
    return x+y;
}

console.log("Additon of 2 numbers using explicit type inference is" + " " + addition(500,200));




