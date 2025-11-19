
import{test,expect}from '@playwright/test'
test("Check login functionality",async({page})=>{
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
    await page.locator("//*[@placeholder='Username']").fill("Admin")
    await page.locator("//*[@placeholder='Password']").fill("admin123")
    await page.locator("//*[@type='submit']").click()
})

