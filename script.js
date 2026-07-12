const generateBtn = document.getElementById("generateBtn");
const outputBox = document.getElementById("outputBox");
const passwordText = document.getElementById("passwordText");
const copyBtn = document.getElementById("copyBtn");
const lengthSlider = document.getElementById("length");
const lengthValue = document.getElementById("lengthValue");

const uppercaseCheckbox = document.getElementById("uppercase");
const lowercaseCheckbox = document.getElementById("lowercase");
const numbersCheckbox = document.getElementById("numbers");
const symbolsCheckbox = document.getElementById("symbols");

const CHAR_SETS = {
  uppercase: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
  lowercase: "abcdefghijklmnopqrstuvwxyz",
  numbers: "0123456789",
  symbols: "!@#$%^&*()_+-=[]{}|;:,.<>?",
};

// Keep the length label in sync with the slider
lengthSlider.addEventListener("input", () => {
  lengthValue.textContent = lengthSlider.value;
});

function generatePassword() {
  const length = Number(lengthSlider.value);

  let pool = "";
  if (uppercaseCheckbox.checked) pool += CHAR_SETS.uppercase;
  if (lowercaseCheckbox.checked) pool += CHAR_SETS.lowercase;
  if (numbersCheckbox.checked) pool += CHAR_SETS.numbers;
  if (symbolsCheckbox.checked) pool += CHAR_SETS.symbols;

  // Guard: at least one option must be selected
  if (pool === "") {
    alert("Select at least one character type.");
    return null;
  }

  let password = "";
  for (let i = 0; i < length; i++) {
    const randomIndex = Math.floor(Math.random() * pool.length);
    password += pool[randomIndex];
  }

  return password;
}

generateBtn.addEventListener("click", () => {
  const password = generatePassword();
  if (!password) return;

  passwordText.textContent = password;
  outputBox.classList.add("filled");

  // Reset the copy button in case a new password is generated after copying
  copyBtn.classList.remove("copied");
});

copyBtn.addEventListener("click", async () => {
  const text = passwordText.textContent;
  if (!text) return;

  try {
    await navigator.clipboard.writeText(text);
    copyBtn.classList.add("copied");
    setTimeout(() => copyBtn.classList.remove("copied"), 1500);
  } catch (err) {
    console.error("Failed to copy password: ", err);
  }
});
