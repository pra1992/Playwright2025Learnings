var GenderType=`female`;

function printGender(){
   let color ;
   if(GenderType.startsWith(`female`)){
       color = `pink`;
       var age = 30;
   }else{
     color = `Orange`;
    age = 40;
   }
     console.log(`Gender is ` + ` ` + GenderType);
     console.log(`age is ` + ` ` + age);
     console.log(`color is ` + ` ` + color);
}

printGender();

/*************Named Function***** */
function printUserName(name){
    console.log(`The username for the named function is ${name}`);  
}
printUserName(`Prashanth`);

/**********function expression*****/
let username = function(name){
    console.log(`The username for function expression is  ${name} `);
}

username(`Prashanth`);

/***********Arrow Function*********** */
const welcomeMessage=()=>`Welcome to Javascript`;
console.log(welcomeMessage());

/***********CallBack Function**************/
function printMovie(moviename, callBack){
    console.log(`Checking for the Ticket`);
    setTimeout(()=>{callBack(moviename)}, 2000);   
}

function bookTicket(moviename){
    console.log(`The movie name is ${moviename}`);
}

printMovie(`3BHK`, bookTicket);