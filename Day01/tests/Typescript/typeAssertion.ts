//imagine response is derived from the API call
let response : any = "Dynamic response received from API";

//casting to another type

let myResponse = <string> response;

//Now all the string manipulation functions can be applied to the above

console.log(myResponse.length);

