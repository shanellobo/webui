const{test, expect} = require('@playwright/test');

test('open login page', async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/login');
    await expect(page).toHaveTitle(/Login/);
    console.log('Login page opened successfully');
    await page.pause();
});
