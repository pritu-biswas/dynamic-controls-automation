

const { Builder, Browser, By } = require('selenium-webdriver');
const assert = require('assert');

const url = 'https://the-internet.herokuapp.com/dynamic_controls';


// Test 1: Remove the checkbox
async function testRemoveCheckbox() {

    const driver = await new Builder()
        .forBrowser(Browser.CHROME)
        .build();

    try {

        await driver.get(url);

        // Find and click Remove button
        const removeButton = await driver.findElement(
            By.xpath("//button[text()='Remove']")
        );

        await removeButton.click();

        // Wait until "It's gone!" message appears
        await driver.wait(async () => {

            const messages = await driver.findElements(
                By.id('message')
            );

            if (messages.length === 0) {
                return false;
            }

            return (await messages[0].getText()) === "It's gone!";

        }, 10000);

        // Wait until checkbox disappears
        await driver.wait(async () => {

            const checkboxes = await driver.findElements(
                By.css('#checkbox input')
            );

            return checkboxes.length === 0;

        }, 10000);

        // Verify success message
        const message = await driver.findElement(
            By.id('message')
        );

        assert.strictEqual(
            await message.getText(),
            "It's gone!"
        );

        // Verify checkbox is removed
        const checkbox = await driver.findElements(
            By.css('#checkbox input')
        );

        assert.strictEqual(checkbox.length, 0);

        console.log('Test 1 Passed: Checkbox removed successfully');

    } finally {

        await driver.quit();

    }
}



// Test 2: Enable the text field
async function testEnableTextField() {

    const driver = await new Builder()
        .forBrowser(Browser.CHROME)
        .build();

    try {

        await driver.get(url);

        // Find the text field
        let textField = await driver.findElement(
            By.css('#input-example input')
        );

        // Verify text field is initially disabled
        assert.strictEqual(
            await textField.isEnabled(),
            false
        );

        // Find and click Enable button
        const enableButton = await driver.findElement(
            By.xpath("//button[text()='Enable']")
        );

        await enableButton.click();

        // Wait until text field becomes enabled
        await driver.wait(async () => {

            const fields = await driver.findElements(
                By.css('#input-example input')
            );

            return fields.length > 0 &&
                await fields[0].isEnabled();

        }, 10000);

        // Find the enabled text field again
        textField = await driver.findElement(
            By.css('#input-example input')
        );

        // Enter your name
        const myName = 'Pritu Biswas';

        await textField.sendKeys(myName);

        // Verify entered name
        assert.strictEqual(
            await textField.getAttribute('value'),
            myName
        );

        // Wait until "It's enabled!" message appears
        await driver.wait(async () => {

            const messages = await driver.findElements(
                By.id('message')
            );

            if (messages.length === 0) {
                return false;
            }

            return (await messages[0].getText()) === "It's enabled!";

        }, 10000);

        // Verify success message
        const message = await driver.findElement(
            By.id('message')
        );

        assert.strictEqual(
            await message.getText(),
            "It's enabled!"
        );

        console.log('Test 2 Passed: Text field enabled successfully');

    } finally {

        await driver.quit();

    }
}



// Run both tests
async function runTests() {

    try {

        await testRemoveCheckbox();

        await testEnableTextField();

        console.log('--------------------------------');
        console.log('All Tests Passed Successfully!');
        console.log('--------------------------------');

    } catch (error) {

        console.error('Test Failed:', error);

        process.exitCode = 1;

    }

}


runTests();
