# Dynamic Controls Automation Testing

## Project Overview
Automated testing of Dynamic Controls using Selenium WebDriver and JavaScript.

**Website:** https://the-internet.herokuapp.com/dynamic_controls

## Technologies Used
- JavaScript
- Selenium WebDriver
- Node.js
- Google Chrome

## Test Cases

### Test 1: Remove Checkbox
- Click the Remove button.
- Verify the "It's gone!" message appears.
- Verify the checkbox is removed from the page.

### Test 2: Enable Text Field
- Verify the text field is initially disabled.
- Click the Enable button.
- Wait until the text field becomes enabled.
- Enter the name "Pritu Biswas".
- Verify the entered name.
- Verify the "It's enabled!" message appears.

## How to Run

Install dependencies:

`npm install`

Run the tests:

`node dynamicControls.js`

## Test Execution Screenshot

![Test Results](test-results.png)