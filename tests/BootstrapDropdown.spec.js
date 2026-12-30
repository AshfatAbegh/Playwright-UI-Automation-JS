const {test, expect} = require('@playwright/test');

test('Bootstrap Dropdown', async({page}) => {
    await page.goto("https://www.jquery-az.com/boots/demo.php?ex=63.0_2");

    await page.locator('.multiselect').click() //Click on the dropdown

    //1
    // const options = page.locator('ul>li label Input')
    // await expect(options).toHaveCount(11)

    //2
    //const options = await page.$$('ul>li label input')
    //await expect(options.length).toBe(11)

    //3
    //Select multiple options form dropdown
        /* const options = await page.$$('ul>li label')
        for(let option of options){

            const value = await option.textContent() // Or - const value = await option.innerText()
            console.log("value is:", value)

            if(value.includes('Angular') || value.includes('Java')){
                 await option.click()
            }
        }*/

        //Deselect options which are already selected
        const options = await page.$$('ul>li label')
        for(let option of options){

            const value = await option.textContent() // Or - const value = await option.innerText()
            console.log("value is:", value)

            if(value.includes('HTML') || value.includes('CSS')){
                 await option.click()
            }
        }
})