import{test,expect}from '@playwright/test'
test('Homepage url and title validation',async({page})=>{
    await page.goto("https://www.demoblaze.com/")
    let pagetitle=page.title()
    console.log(pagetitle)
    await expect(page).toHaveTitle('STORE')
    let pageurl=page.url()
    console.log(pageurl)
    await expect(page).toHaveURL('https://www.demoblaze.com/')
    await page.close()
})