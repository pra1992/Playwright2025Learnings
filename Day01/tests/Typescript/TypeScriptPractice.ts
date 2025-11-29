// finding the number of elements in the array

let nums = [2,4,5,2,1,2];
let count =0;
type element= number;
function numberOfOccurences(temp : number): number{
    for(let i=0; i<=(nums.length)-1; i++){

        if(nums[i]===temp){
            count = count + 1;
                    }
    }
    return count;
}

console.log(numberOfOccurences(5));

//factorial of a number.
type factorial = number;
function factorial(x:factorial):number{
        let result = 1;
      let initialNum =1;
    if(typeof x=== "number"){
     console.log("Valid number for which factorial can be calculated");
      for(let i = initialNum; i<=x; i++){
        result = result*i;  
      }
    }else{
        console.log("Invalid");
        return -1;
    }
   return result
}

console.log(factorial(5));


//fibonocci series

type input = number;

function fib(y:input){
    let first = 0;
    let second = 1;
    for(let i=0; i<y; i++){
        let next = first + second;
        first = second;
        second = next;
    }
}

   