// src/index.ts
async function fetchValue() {
  try {
    const response = await fetch("/.netlify/functions/hello");
    const data = await response.json();
    const displayElement = document.getElementById("display");
    if (displayElement) {
      displayElement.textContent = data.value;
    }
  } catch (error) {
    console.error("Error fetching value:", error);
  }
}

document.addEventListener("DOMContentLoaded", fetchValue);
