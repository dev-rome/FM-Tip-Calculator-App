# Frontend Mentor - Tip calculator app solution

This is my solution to the [Tip calculator app challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/tip-calculator-app-ugJNGbJUX). Enter a bill, a tip and the number of people, and it works out how much each person pays.

![The tip calculator showing a $142.55 bill with a 15% tip split between 5 people](./design/screenshot.png)

## Table of contents

- [Frontend Mentor - Tip calculator app solution](#frontend-mentor---tip-calculator-app-solution)
  - [Table of contents](#table-of-contents)
  - [Overview](#overview)
    - [The challenge](#the-challenge)
    - [Links](#links)
  - [My process](#my-process)
    - [Built with](#built-with)
    - [What I learned](#what-i-learned)
    - [Useful resources](#useful-resources)
  - [Author](#author)

## Overview

### The challenge

Users should be able to:

- View the optimal layout for the app depending on their device's screen size
- See hover states for all interactive elements on the page
- Calculate the correct tip and total cost of the bill per person

### Links

- Live site: [fm-tip-calculator-project.netlify.app](https://fm-tip-calculator-project.netlify.app/)
- Solution: [View on Frontend Mentor](https://www.frontendmentor.io/solutions/tip-calculator-with-css-grid-flexbox-and-vanilla-javascript-mFfF5bzeGa)

## My process

### Built with

- Semantic HTML5 markup
- CSS custom properties
- CSS Grid
- Flexbox
- Mobile-first workflow
- Vanilla JavaScript

### What I learned

**Starting with a default value.** A tip might not be picked yet, so the percentage starts at `0` and only changes if there is something to read. A custom tip is checked last, so it wins.

```js
let tipPercent = 0;
if (tipChecked) {
    tipPercent = Number(tipChecked.value);
}
if (customTip.value) {
    tipPercent = Number(customTip.value);
}
```

**Scope.** A variable created inside one event listener can't be used in another. Reading every input inside one function, and calling it from each listener, solved that.

**Event bubbling.** One listener on the `<fieldset>` hears changes from all the tip options inside it.

**What a reset button does.** `type="reset"` clears the form fields without any JavaScript, but not the text my code added to the page, so I reset the amounts myself.

```js
form.addEventListener("reset", resetResults);
```

### Useful resources

- [MDN: Event bubbling](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Event_bubbling) - How one listener can handle several elements.
- [MDN: HTMLInputElement.checked](https://developer.mozilla.org/en-US/docs/Web/API/HTMLInputElement/checked) - How to read and change whether a radio button is selected.
- [MDN: Number.toFixed()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/toFixed) - How to show amounts with two decimals.

## Author

- Portfolio - [jeromehaynes.com](https://jeromehaynes.com/)
- GitHub - [@dev-rome](https://github.com/dev-rome)
- Frontend Mentor - [@dev-rome](https://www.frontendmentor.io/profile/dev-rome)
- LinkedIn - [Jerome Haynes](https://www.linkedin.com/in/jerome-haynes/)
- X - [@rome_dev](https://x.com/rome_dev)
