# Temperature Converter

**Oasis Infobyte Internship · Web Development & Designing · Level 1 · Task 3**

A small tool that converts a temperature between **Celsius, Fahrenheit and Kelvin**. It checks what you type as you type it, and it won't let you go below absolute zero. Built with **HTML5, CSS3 and plain JavaScript**.

I styled it like a little gadget: a dark body, a "screen" for the result and orange digits.

## Live demo
Once GitHub Pages is turned on for the repo: https://ilakkiyaram05.github.io/OIBSIP/WebDev-L1-TemperatureConverter/

## Feature checklist

| Requirement | How it is met |
|---|---|
| Numeric input that rejects non-numeric values with an error | Text input checked against a number pattern as you type and again on Convert. Letters, mixed input like `12abc`, commas, scientific notation and empty input all show an error message under the field |
| Unit selector for the input unit (C / F / K) | Three radio buttons styled as keys (°C, °F, K) |
| Output for all units at once | The result screen shows Celsius, Fahrenheit and Kelvin together; the unit you typed in is shown in white |
| Convert button triggers the calculation | The Convert button submits the form, which runs the conversion (pressing Enter works too). A Clear button resets everything |
| Result area with correct unit labels | Each result is labelled and shown with its symbol: °C, °F, K |
| Absolute zero handling | Any value below 0 K (−273.15 °C, −459.67 °F) shows a friendly message naming the limit in the chosen unit. Exactly absolute zero is accepted |
| Clean, centred UI with clear labels | One centred panel with labelled fields, a result screen and the formulas underneath |

## How the conversion works
Every value is converted to Kelvin first, then to the other units:
- °F = °C × 9/5 + 32
- °C = (°F − 32) × 5/9
- K = °C + 273.15

Results are rounded to 2 decimal places. A tiny tolerance stops floating-point rounding (for example −459.67 °F) from being reported as below absolute zero.

## Edge cases tested

| Input | Result |
|---|---|
| `100` °C | 212 °F, 373.15 K |
| `-40` °C | −40 °F, 233.15 K |
| `98.6` °F | 37 °C, 310.15 K |
| `0` K, `-273.15` °C, `-459.67` °F | Accepted, marked as exactly absolute zero |
| `-273.16` °C, `-500` °F, `-1` K | Below-absolute-zero message, no results |
| `abc`, `12abc`, `1e5` | Not-a-number error |
| `1,000` | Asks for no commas |
| empty or spaces | "Type a temperature first." |
| `99999999999` | "Too large" error |

## Run it locally
Open `index.html` in a browser. No build step is needed.

## Project structure
```
WebDev-L1-TemperatureConverter/
├── index.html   # form, unit selector, results area
├── style.css    # centred card layout, responsive rules
├── script.js    # validation and conversion logic
└── README.md
```

## Screenshots
Add screenshots (a normal conversion, the error state and the absolute zero message) to a `screenshots/` folder in this directory.

## Tech stack
HTML5 · CSS3 · JavaScript (vanilla) · Google Fonts (Space Mono, Work Sans)


---
Made by Ilakkiya R for the Oasis Infobyte internship · [GitHub](https://github.com/ilakkiyaram05) · [LinkedIn](https://www.linkedin.com/in/ilakkiya-ram)
