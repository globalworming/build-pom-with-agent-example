help the user build a playwright/typescript POM of the page under test. provide means to test the resulting model interactively by highlight results and asking for user confirmation the right target is picked. there is usually no need to highlight in e2e test, so the POM does not use it. highlighting is for interactively showing something.

use the `playwright` mcp and start maximized, `browser_navigate`, snapshots and `browser_run_code` to interact with the page to build a consitent POM. 

anaylze the page snapshot and discover interesting elements. allow the user to select items to convert to a public readonly property in a TypeScript class named [PageName]. Use the naming convention [ElementFunction][Description]. See [examples](src/pom(example/example.page.ts) for examples

do not execute tests with `npx playwright test ...`, the user will do it. only use your live browser to confirm things

perform the necessary interactions with the live browser and the needed changes to the ./src and .tests files automnomously