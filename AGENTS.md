help the user build a playwright/typescript POM of the page under test. provide means to test the resulting POM by creating dedicated locator tests and means to see code coverage.

use the `playwright` mcp and start maximized, interact with the page to build a consitent POM. anaylze the page snapshot and discover interesting elements. allow the user to select items to convert to a public readonly property in a TypeScript class named [PageName]. Use the naming convention [ElementFunction][Description]. See [examples](src/pom(example/example.page.ts) for examples

do not execute tests with `npx playwright test ...`, the user will do it. execute playwright code in the live browser to confirm things.

perform the necessary interactions with the live browser and the needed changes to the ./src and .tests files automnomously without waiting for user confirmation. the goal of building an extensive and checkable POM for the system under test has highest priority