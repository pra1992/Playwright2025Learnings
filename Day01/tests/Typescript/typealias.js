var username;
username = 524698;
username = "prasanthsnkr@gmail.com";
var accountNumber;
accountNumber = 4756201236478452;
accountNumber = "AS400";
accountNumber = false;
function invokeBrowsers(browserName) {
    if (browserName === "Chrome") {
        console.log("Launch the chrome browser");
    }
    else if (browserName === "Safari") {
        console.log("Launch the Safari Browser");
    }
    else {
        console.log("No Browsers");
    }
}
invokeBrowsers("Safari");
var profile = {
    adminName: "Expleo",
    entitlements: ['server'],
    empName: "Prasanth",
    empId: 7325,
    joiningDate: "09-09-2024"
};
console.log(profile.adminName);
console.log(profile.empId);
console.log(profile.empName);
console.log(profile.entitlements);
console.log(profile.joiningDate);
console.log(profile);
var Chromebrowser = {
    browser: "Chrome",
    version: 131
};
var Edgebrowser = {
    browser: "Edge",
    version: 130
};
function launchBrowser(websearch) {
    if (websearch.browser === "Chrome") {
        console.log("browser name is " + websearch.browser);
        console.log("browser version is " + websearch.version);
    }
    else {
        console.log("browser name is " + websearch.browser);
        console.log("browser version is " + websearch.version);
    }
}
launchBrowser(Chromebrowser);
