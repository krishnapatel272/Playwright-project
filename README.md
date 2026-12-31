This Playwright automation project demonstrates UI test automation skills using JavaScript. The project covers e-commerce user journeys. The project is built using the Page Object Model (POM) design pattern, with fixtures organised separately to improve scalability and maintainability. It was created as part of my personal learning portfolio. I used GitHub Copilot to troubleshoot code and analyse failures.


The technologies used:
<li>Playwright</li>
<li>JavaScript</li>
<li>Node.js</li>
<li>Git</li>

<br>

Test scenarios:
<li>valid login </li>
<li>invalid login</li>
<li>locked out user</li>
<li>slow login</li>
<li>logout from application</li>
<li>navigating to about page</li>
<li>viewing dynamic catalog option</li>
<li>add item to cart</li>
<li>filter an option</li>
<li>remove item from cart</li>
<li>successful checkout</li>
<li>invalid checkout</li>
<li>cancelling checkout</li>

<br>

Project structure:
<li>fixtures/</li>
<li>pages/		#Page Object Model (POM) classes</li>
<li>tests/		#test cases</li>
<li>playwright.config.js</li>
<li>package.json</li>
<li>README.md</li>

<br>

How to run tests:

npx playwright test (include --headed to run in headed mode)


