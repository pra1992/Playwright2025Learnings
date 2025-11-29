
let ReversedCompanyName = "oelpxe";

function reverse(){
    let CompanyName = "";

    let chars = ReversedCompanyName.split("");

    for(let i= chars.length-1; i>=0; i--){
       CompanyName = CompanyName+chars[i];
    }

    return CompanyName
}

console.log("The original company name is" +" " + reverse());

//******************Arrays********** *//

/****Push adds the last element in the array*** */
let browserActions = ["Login", "Sign Up", "User Profile"];
browserActions.push("check notifications");
console.log(browserActions);

/******Pop removes the last element*****/

browserActions.pop();

console.log(browserActions);

/*****Shift removes the first element of the array***/
browserActions.shift();
console.log(browserActions);

/****unshift to add an one or more elements to the beginning of the arry*** */
browserActions.unshift('navigate','click','press');
console.log(browserActions);

/******* slice--extracts a section of the array without modifying the  original array. Index will start from 0****/
let cart = ['mouse','keyboard','bluetooth','camera','airpods','phone','speakers'];
let finalpurchase = cart.slice(1,5);
console.log(finalpurchase);

//splice can add or remove elements to an array. The first arg is the element to start the deletion, 2nd is the number of elements, and then we can REPLACE with the new elements i.e., smartwatch or pendrive
cart.splice(1,2,'smartwatch','pendrive');
console.log(cart);

//Spread syntax--same as concatination

let numbers = [9,10];
let copiedNumbers = [...numbers];
console.log(copiedNumbers);

//merge using the spread syntax
let array1 = [1,2];
let array2 = [3,4];
let mergedArray = [...array1,...array2];
console.log(mergedArray);

//Adding new numbers between the arrays
let newArray = [1, ...numbers, 2025]
console.log(newArray);

//sorting of the Array

let numberArray =[6,1,9.85,200,420];
// sorting in ascending order, will take the args as a,b and check for the difference. If a-b is 0 no change in position , a-b is positive/negative, swap the postion 
numberArray.sort((a,b)=>a-b);
console.log(numberArray);

//sorting in descending order
numberArray.sort((a,b)=>b-a);
console.log(numberArray);

//foreach loop--> declare a temp variable
numberArray.forEach((num)=>{
    console.log("The temp variable is " + " " + num);
})

//Map
let newNumberArray = [1,9,18,260];
let squared= newNumberArray.map((num)=>num*num);
console.log(squared);

//filter funtion to print only even numbers from the array
 let evenNumber = newNumberArray.filter((num)=>num%2===0);
 console.log("Even numbers are " + " " + evenNumber);

 //join method
console.log(newNumberArray.join('-'));

//heterogenous Array
let heterogenousArray=[1,2,true,undefined, ['PW', 'Selenium', true]]
console.log(heterogenousArray);

//Intersection of 2 arrays
let array3 = [1,2,4,9,30];
let array4 = [3,21,4,6];
function intesection (array3, array4){
    let commonArray=[];
    for(let i=0; i<array3.length; i++){
        for(let j=0; j<array4.length; j++){
            if(array3[i]===array4[j]){

                commonArray.push(array3[i]);

            }
        }
    }

    return commonArray;
}

console.log("The intersected array elements are " + " "+ intesection(array3,array4));



