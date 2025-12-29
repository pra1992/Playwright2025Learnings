/**************Numeric enum *************/
var Status;
(function (Status) {
    Status[Status["Pass"] = 1] = "Pass";
    Status[Status["Fail"] = 2] = "Fail";
    Status[Status["Skip"] = 3] = "Skip";
})(Status || (Status = {}));
function printTestResult(testName, result) {
    console.log("TestName : ".concat(testName) + "result code is" + " " + "".concat(result));
}
printTestResult('Login Functionality', Status.Fail);
printTestResult('Signup Functionality', Status.Pass);
printTestResult('OTP Functionality', Status.Skip);
/*********String Enum**********/
var BrowserType;
(function (BrowserType) {
    BrowserType["Chrome"] = "Chromium";
    BrowserType["Firefox"] = "Gecko";
    BrowserType["Edge"] = "Webkit";
    BrowserType["Safari"] = "Opera";
})(BrowserType || (BrowserType = {}));
function launchBrowser(browswer) {
    console.log("The browser to be called is ".concat(browswer));
}
launchBrowser(BrowserType.Firefox);
launchBrowser(BrowserType.Chrome);
launchBrowser(BrowserType.Edge);
/***********Heterogenous Enum****************/
var BrowserStatus;
(function (BrowserStatus) {
    BrowserStatus[BrowserStatus["Open"] = 0] = "Open";
    BrowserStatus[BrowserStatus["Incognito"] = 1] = "Incognito";
    BrowserStatus[BrowserStatus["SameTab"] = 2] = "SameTab";
    BrowserStatus["Crash"] = "Crashed";
    BrowserStatus[BrowserStatus["Close"] = 0] = "Close";
    BrowserStatus[BrowserStatus["any"] = 1] = "any";
})(BrowserStatus || (BrowserStatus = {}));
function invokeBrowser(browserState) {
    return "Browser state is ".concat(browserState);
}
console.log(invokeBrowser(BrowserStatus.Close));
console.log(invokeBrowser(BrowserStatus.Crash));
console.log(invokeBrowser(BrowserStatus.Open));
console.log(invokeBrowser(BrowserStatus.Incognito));
console.log(invokeBrowser(BrowserStatus.SameTab));
console.log(invokeBrowser(BrowserStatus.any));
