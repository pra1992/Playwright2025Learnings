import {test, expect} from "@playwright/test";
const fs = require('fs');
const path = require('path');

const LoginData = JSON.parse(fs.readFileSync(path.join(__dirname, "../../Data/loginData.json"), "utf-8"));

test(`Load data from json file ${LoginData[0].TCaseId}`, async()=>{
   console.log(LoginData[0].Username);
   expect(LoginData[0].Username).toBe('demoSalesManager');
})

test.only('Print all data from json file through foreach', async()=>{
    LoginData.forEach((element: { TCaseId: any; Username: any; Password: any; }) => {
        console.log(element.TCaseId);
        console.log(element.Username);
        console.log(element.Password);
    });
});

    