const testName: string = "Valid login";
const expectedStatus: number = 200;
let retries: number = 0;
let passed: boolean = false;
let browser = "chromium";

retries = retries + 1;
passed = true;

console.log(`${testName} | status ${expectedStatus} | browser ${browser}`);
console.log(`passed: ${passed} | retries: ${retries}`);

