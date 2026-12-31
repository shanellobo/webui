const { test, expect } = require('@playwright/test');

test('Test website responsiveness on different devices', async({ page }) => {

    test.setTimeout(180000);

    
    await page.goto('https://www.automationexercise.com/', {
        waitUntil: 'domcontentloaded',
        timeout: 60000
    });

    console.log('Website opened successfully');

    await page.waitForTimeout(4000);

  
    console.log('Testing Mobile Viewport');

    await page.setViewportSize({
        width: 375,
        height: 667
    });

    await page.waitForTimeout(4000);

    
    await expect(page.locator('.logo img')).toBeVisible();

    
    await expect(page.locator('.navbar-nav')).toBeVisible();

    console.log('Mobile Viewport: 375 x 667');
    console.log('Mobile navigation verified successfully');

    await page.waitForTimeout(4000);

    

    console.log('Testing Tablet Viewport');

    await page.setViewportSize({
        width: 768,
        height: 1024
    });

    await page.waitForTimeout(4000);

    
    await expect(page.locator('.logo img')).toBeVisible();
    await expect(page.locator('.navbar-nav')).toBeVisible();

    console.log('Tablet Viewport: 768 x 1024');
    console.log('Tablet navigation verified successfully');

    await page.waitForTimeout(4000);

    
    console.log('Testing Desktop Viewport');

    await page.setViewportSize({
        width: 1366,
        height: 768
    });

    await page.waitForTimeout(4000);

    
    await expect(page.locator('.logo img')).toBeVisible();
    await expect(page.locator('.navbar-nav')).toBeVisible();

    console.log('Desktop Viewport: 1366 x 768');
    console.log('Desktop navigation verified successfully');

    await page.waitForTimeout(4000);

    

   
    console.log('RESPONSIVENESS TEST COMPLETED');
   

});