// temperature converter - task 3, plain JavaScript

const ABS_ZERO = { C: -273.15, F: -459.67, K: 0 };
const SYMBOL = { C: "°C", F: "°F", K: "K" };
const BIGGEST = 1e9; // anything past this is probably a typo

const form = document.getElementById("converter");
const input = document.getElementById("temp-input");
const errorBox = document.getElementById("input-error");
const statusBox = document.getElementById("status");
const out = {
  C: document.getElementById("out-C"),
  F: document.getElementById("out-F"),
  K: document.getElementById("out-K"),
};

// I convert everything to Kelvin first and then out to the other units.
// that way I only need 2 formulas instead of 6.
function toKelvin(value, unit) {
  if (unit === "C") return value + 273.15;
  if (unit === "F") return (value - 32) * 5 / 9 + 273.15;
  return value;
}

function fromKelvin(k) {
  const c = k - 273.15;
  return { C: c, F: c * 9 / 5 + 32, K: k };
}

// 2 decimal places, and no "-0" (that looked weird)
function nice(n) {
  let r = Math.round(n * 100) / 100;
  if (Math.abs(r) < 0.005) r = 0;
  return r.toLocaleString("en-US", { maximumFractionDigits: 2 });
}

// checks what was typed. returns the number, or an error message
function check(raw) {
  const text = raw.trim().replace(/\u2212/g, "-"); // someone might paste a real minus sign
  if (text === "") return { error: "Type a temperature first.", empty: true };
  if (text.includes(",")) return { error: "No commas please. Use a dot for decimals, like 36.6" };
  if (!/^[+-]?(\d+\.?\d*|\.\d+)$/.test(text)) return { error: `"${raw.trim()}" isn't a number. Try something like 25 or -40.5` };
  const value = parseFloat(text);
  if (Math.abs(value) > BIGGEST) return { error: "That's too big. Keep it between -1,000,000,000 and 1,000,000,000." };
  return { value, text: text.replace(/^\+/, "") };
}

function showError(msg) {
  errorBox.textContent = msg;
  input.classList.add("invalid");
  input.setAttribute("aria-invalid", "true");
}

function hideError() {
  errorBox.textContent = "";
  input.classList.remove("invalid");
  input.setAttribute("aria-invalid", "false");
}

function blank(msg, type) {
  for (const u in out) {
    out[u].textContent = "--";
    out[u].parentElement.classList.remove("from");
  }
  statusBox.textContent = msg;
  statusBox.className = "status" + (type ? " " + type : "");
}

function convert() {
  const unit = form.querySelector('input[name="unit"]:checked').value;
  const result = check(input.value);

  if (result.error) {
    showError(result.error);
    blank("Fix the number above and try again.", "bad");
    input.focus();
    return;
  }
  hideError();

  let k = toKelvin(result.value, unit);
  // floating point: -459.67 °F comes out as -0.00000000000006 K, which isn't really below zero
  if (Math.abs(k) < 1e-9) k = 0;

  if (k < 0) {
    blank(`${result.text} ${SYMBOL[unit]} is colder than absolute zero (${nice(ABS_ZERO[unit])} ${SYMBOL[unit]}). Nothing can be that cold, so try a higher number.`, "cold");
    return;
  }

  const all = fromKelvin(k);
  for (const u in out) {
    out[u].textContent = `${nice(all[u])} ${SYMBOL[u]}`;
    out[u].parentElement.classList.toggle("from", u === unit);
  }
  statusBox.textContent = k === 0 ? "That's exactly absolute zero." : "Done.";
  statusBox.className = "status ok";
}

// Convert button (Enter also works because it's a submit button)
form.addEventListener("submit", (e) => {
  e.preventDefault();
  convert();
});

// check while typing, but only convert when the button is pressed
input.addEventListener("input", () => {
  const result = check(input.value);
  if (result.error && !result.empty) showError(result.error);
  else hideError();
});

document.getElementById("reset-btn").addEventListener("click", () => {
  form.reset();
  hideError();
  blank("Nothing yet.");
  input.focus();
});
