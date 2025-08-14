const tempRange = document.getElementById("tempRange");
const tempDisplay = document.getElementById("tempDisplay");

tempRange.addEventListener("input", () => {
    tempDisplay.textContent = `${tempRange.value}°C`;
})