
/**************Numeric enum *************/
enum Status {
    Pass = 1,
    Fail = 2,
    Skip = 3
}


function printTestResult(testName: string, result: Status): void {
    console.log(`TestName : ${testName}` + `result code is` + ` ` + `${result}`);
}

printTestResult('Login Functionality', Status.Fail);
printTestResult('Signup Functionality', Status.Pass);
printTestResult('OTP Functionality', Status.Skip);


/*********String Enum**********/

enum BrowserType {
    Chrome = 'Chromium',
    Firefox = 'Gecko',
    Edge = 'Webkit',
    Safari = 'Opera'
}

function launchBrowser(browswer: BrowserType) {
    console.log(`The browser to be called is ${browswer}`);
}

launchBrowser(BrowserType.Firefox);
launchBrowser(BrowserType.Chrome);
launchBrowser(BrowserType.Edge);


/***********Heterogenous Enum****************/
enum BrowserStatus {
    Open,
    Incognito,
    SameTab,
    Crash = `Crashed`,
    Close =`abort`,
    any=`refresh`
}

function invokeBrowser(browserState: BrowserStatus): string {
    return `Browser state is ${browserState}`;
}

console.log(invokeBrowser(BrowserStatus.Close));
console.log(invokeBrowser(BrowserStatus.Crash));
console.log(invokeBrowser(BrowserStatus.Open));
console.log(invokeBrowser(BrowserStatus.Incognito));
console.log(invokeBrowser(BrowserStatus.SameTab));
console.log(invokeBrowser(BrowserStatus.any));


