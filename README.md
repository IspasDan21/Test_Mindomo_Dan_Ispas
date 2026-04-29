# Mindomo Cypress Test

## Test Overview

This is a small QA automation project where I wrote a Cypress test for a real user flow on the Mindomo website.

The goal was to simulate how a user would interact with the templates section and validate that everything works as expected.

---

## What the test covers

The test does the following:

* Opens the Mindomo templates page
* Uses the search bar to look for "project"
* Checks that results are displayed
* Clicks on one of the templates
* Verifies that the template page opens correctly

---

## How to run it

1. Install dependencies:

```
npm install
```

2. Run Cypress:

```
npx cypress open
```

3. Open the test file:

```
mindomo_templates.cy.js
```

---

## Things I ran into

While building this, I had to deal with:

* Multiple elements matching the same selector
* Hidden elements being picked up by Cypress
* Making sure I interact only with visible UI elements

I handled this by using things like:

```
.filter(':visible')
```

---

## What I would improve

If I had more time, I would:

* Add more edge case tests (invalid searches, empty input)
* Use more stable selectors if available (like data attributes)
* Add API intercepts for better control over test behavior

---

## Tech used

* Cypress
* JavaScript
* Node.js
