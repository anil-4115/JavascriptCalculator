# SmartCalc — JavaScript Calculator

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)

SmartCalc is a responsive calculator developed for Full Stack Development Assignment 5 using HTML5, CSS3 and vanilla JavaScript. No backend, dependencies or database are required.

**[Live application on Vercel](https://javascriptcalculator-phi.vercel.app)** | **[Source code](https://github.com/anil-4115/JavascriptCalculator)**

## Features

- Numeric keypad (0–9), addition, subtraction, multiplication and division.
- Decimal support, percentage (current entry divided by 100), sign toggle.
- C clears the current entry; AC resets the calculation.
- Division-by-zero and non-finite result handling; duplicate decimal prevention.
- Dynamic display using DOM manipulation and event listeners.
- Responsive CSS Grid layout, light/dark theme with saved preference.
- Keyboard shortcuts and session calculation history (up to 20 entries).

Operations execute sequentially like a basic handheld calculator.

## Project structure

```text
JavascriptCalculator/
├── index.html   # Form, keypad and display
├── style.css    # Responsive layout and themes
├── script.js    # Calculator logic and DOM events
└── README.md
```

## Run locally

```bash
git clone https://github.com/anil-4115/JavascriptCalculator.git
cd JavascriptCalculator
```

Open index.html in a browser or use a static development server.

## Keyboard controls

| Key | Action |
| --- | --- |
| 0–9, . | Numeric input |
| +, -, *, / | Arithmetic |
| % | Percentage |
| Enter or = | Calculate |
| Escape | All clear |
| Delete or Backspace | Clear current entry |

## Testing

Ten JavaScript logic checks passed during development using a simulated DOM. Browser and mobile visual testing should be performed separately.

| Input | Expected |
| --- | --- |
| 12 + 8 = | 20 |
| 9 − 4 = | 5 |
| 6 × 7 = | 42 |
| 20 ÷ 4 = | 5 |
| 25 % | 0.25 |
| 0.1 + 0.2 = | 0.3 |
| 8 ÷ 0 = | Cannot divide by zero |
| 7 + 9 C 2 = | 9 |
| 1.2.3 | 1.23 |
| 8 ÷ 0 = 5 | 5 |

## Assignment coverage

HTML forms and controls, CSS styling and responsive media queries, JavaScript functions, operators, event handling, DOM manipulation, input validation and error handling.

## Deployment

Hosted on Vercel: https://javascriptcalculator-phi.vercel.app

To deploy another instance, import the GitHub repository into Vercel, select Other as the framework, use the repository root, and leave the build command empty. No environment variables are needed.

## Author

Anil Verma — Software Engineering student  
[GitHub profile](https://github.com/anil-4115)
