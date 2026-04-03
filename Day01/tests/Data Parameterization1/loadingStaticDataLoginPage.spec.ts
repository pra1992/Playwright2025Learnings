import test from "@playwright/test";
import { parse } from "csv-parse/sync";
import fs from "fs";
import path from "path";
 
interface LoginData {
    TCID: string;
    Username: string;
    Password: string;
}
 
const LoginData = parse(fs.readFileSync(path.resolve(__dirname, "../../Data/loginData.csv")), {
        columns: true,
        skip_empty_lines: true
    }) as LoginData[]

for(let data of LoginData){
test(`Loading static data in login page ${data.TCID}`, async({page})=>{ 
    await page.goto("http://leaftaps.com/opentaps/control/main");
    const username = page.locator("#username");
    const password = page.locator("#password");
    const loginButton = page.locator(".decorativeSubmit");
    await username.fill(data.Username);
    await password.fill(data.Password);
    await loginButton.click();
    await page.waitForTimeout(3000);
})
}