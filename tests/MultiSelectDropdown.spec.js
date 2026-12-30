const {test, expect} = require('@playwright/test');

test('Handle Multi Select Dropdowns', async ({page}) => {

    await page.goto('https://testautomationpractice.blogspot.com/');

    //Select multiple options from multi select dropdown
    await page.selectOption("#colors", ['Blue', 'Green', 'Red']);
    
    //Assertions
    //1) Check Number of options in dropdown
    //const options = await page.locator('#colors option')
    //await expect(options).to.HaveCount(7);

    //Assertions
    //2) Check number of options in dropdown using JS Array 
    const options = await page.$$('#colors option');
    await expect(options.length).toBe(7);

    await page.waitForTimeout(5000);

    //Check presence of value in the dropdown
    const content = await page.locator('#colors').textContent()
    await expect(content.includes('Blue')).toBeTruthy();

});