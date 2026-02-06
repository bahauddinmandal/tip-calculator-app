# Frontend Mentor - Tip calculator app solution

This is a solution to the [Tip calculator app challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/tip-calculator-app-ugJNGbJUX). Frontend Mentor challenges help you improve your coding skills by building realistic projects.

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
- [Author](#author)

## Overview

### The challenge

Users should be able to:

- View the optimal layout for the app depending on their device's screen size
- See hover states for all interactive elements on the page
- Calculate the correct tip and total cost of the bill per person

### Screenshot

![](./screenshot.jpg)

### Links

- Solution URL: [GitHub](https://github.com/bahauddinmandal/tip-calculator-app)
- Live Site URL: [Netlify](https://bahauddinmandal-fm11.netlify.app/)

## My process

### Built with

- Semantic HTML5 markup
- CSS Custom Properties (Variables)
- Flexbox & CSS Grid
- Mobile-first workflow
- **BEM** (Block Element Modifier) naming convention
- Fluid Typography & Spacing using `clamp()`
- Vanilla JavaScript (Event Delegation)

### What I learned

This project was a deep dive into writing clean, maintainable code. Here are a few key takeaways:

**1. Semantic HTML Structure**
Instead of using standard `div`s for the results, I used a Definition List (`<dl>`) combined with the `<output>` tag. This provides better context for screen readers, linking the label directly to the calculated value.

```html
<dl class="results-card__list">
  <div class="results-card__row">
    <dt class="results-card__label">Tip Amount</dt>
    <dd class="results-card__value">
      $<output id="output-tip-amount">0.00</output>
    </dd>
  </div>
</dl>
```

**2. JavaScript Event Delegation with Guard Clauses**
To handle the grid of tip buttons efficiently, I used Event Delegation on the parent container. A critical lesson was implementing a "Guard Clause" to ensure clicks on the container or the custom input didn't trigger the button logic.

```js
tipSelectorBtns.addEventListener("click", (e) => {
  if (e.target.tagName !== "BUTTON") return;
  // Logic continues...
});
```

### Continued development

In future projects, I want to focus more on:

- deeply understanding `aria-live` regions for dynamic content updates.
- Experimenting with CSS Subgrid for aligning nested layouts.

## Author

- email - [bahauddin.one@gmail.com](mailto:bahauddin.one@gmail.com)
- Frontend Mentor - [@bahauddinmandal](https://www.frontendmentor.io/profile/bahauddinmandal)
- twitter - [@bahauddinmandal](https://x.com/bahauddinmandal)
