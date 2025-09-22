import {Browser, chromium,firefox,webkit, expect, Locator, Page} from '@playwright/test';
//IIFE is a asnynomous function
(async ()=>{
         let browser:Browser =  await chromium.launch(
            {
                headless: false,
                channel : 'msedge',
                //executablePath : `/Applications/Brave Browser.app/Contents/MacOS/Brave Browser`
            }) 
            /**
             * channel : 'chrome',
             * 
             * channel : 'msedge',(install manually if doenot exist), 
             * 
             * channel : 'opera' (download and provide 
             * executablePath : `/Applications/Opera.app/Contents/MacOS/Opera`
             * 
             * channel : 'brave',
             * executablePath : `/Applications/Brave Browser.app/Contents/MacOS/Brave Browser`
             */
           let page : Page = await browser.newPage();
         await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/login');
         
         let title : String = await page.title();
         console.log('Title is ' + title);
         expect(title).toBe('Account Login');

         let emailId : Locator = page.locator('#input-email');
         await emailId.fill('test@gmail.com');

         //await page.close();
})();