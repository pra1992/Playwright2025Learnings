let username : number | string ;
username = 524698;
username = "prasanthsnkr@gmail.com";


// type-alias
type productType =  number | string | boolean;
let accountNumber : productType;
accountNumber = 4756201236478452;
accountNumber = "AS400";
accountNumber = false;

//type-alias invoking using function union

type supportedBrowsers = "Chrome" | "Safari";
 function invokeBrowsers(browserName : supportedBrowsers){
    if (browserName === "Chrome"){
        console.log("Launch the chrome browser");
    }
    else if( browserName === "Safari"){
        console.log("Launch the Safari Browser")
    }
    else{
        console.log("No Browsers")
    }
 }
invokeBrowsers("Safari");


//type-alias using function intesection

type admin = {
    adminName : string,
    entitlements :string[]
}
type employee = {
    empName : string,
    empId : number,
    joiningDate: string
}

type QA = admin & employee;
let profile : QA = {
    
    adminName : "Expleo",
    entitlements :['server'],
    empName : "Prasanth",
    empId : 7325,
    joiningDate: "09-09-2024"

}

console.log(profile.adminName);
console.log(profile.empId);
console.log(profile.empName);
console.log(profile.entitlements);
console.log(profile.joiningDate);
console.log(profile);



//Classroom activities
/***
 * Define the type supportedBrowser = Chrome|Edge
 * Define the browserVersion = 131|130
 * Define the browserProfile using the object Literal
 * Define the arguments to pass to the function
 * Define the function and pass the argument as browserProfile
 */

type availableBrowser = "Chrome"| "Edge";
type browserVersion = 131|130;

type browserProfile = {
    browser : availableBrowser,
    version : browserVersion
}

const Chromebrowser : browserProfile ={
    browser : "Chrome",
    version :131
}

const Edgebrowser: browserProfile ={
   browser : "Edge",
    version :130
}

function launchBrowser (websearch : browserProfile) :void{
    if(websearch.browser === "Chrome"){
        console.log("browser name is " + websearch.browser);
        console.log("browser version is " + websearch.version);
    }
    else
    {
        console.log("browser name is " + websearch.browser);
        console.log("browser version is " + websearch.version);
    }
}

launchBrowser(Chromebrowser);

