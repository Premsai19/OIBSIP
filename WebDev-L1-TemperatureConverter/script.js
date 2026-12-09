/**
 * ThermoConvert Pro — Temperature Calculation Engine
 * OIBSIP Web Development Level 1 Task 3
 */

document.addEventListener("DOMContentLoaded", () => {
  // DOM Element References
  const tempInput = document.getElementById("tempInput");
  const sourceUnit = document.getElementById("sourceUnit");
  const convertBtn = document.getElementById("convertBtn");
  const resetBtn = document.getElementById("resetBtn");
  const clearBtn = document.getElementById("clearBtn");
  const inputError = document.getElementById("inputError");
  const alertBox = document.getElementById("alertBox");

  const valCelsius = document.getElementById("valCelsius");
  const valFahrenheit = document.getElementById("valFahrenheit");
  const valKelvin = document.getElementById("valKelvin");

  const tileCelsius = document.getElementById("tileCelsius");
  const tileFahrenheit = document.getElementById("tileFahrenheit");
  const tileKelvin = document.getElementById("tileKelvin");

  const thermometerFill = document.getElementById("thermometerFill");
  const stateBadge = document.getElementById("stateBadge");
  const presetBtns = document.querySelectorAll(".preset-btn");

  // Constant: Absolute Zero Boundaries
  const ABSOLUTE_ZERO = {
    celsius: -273.15,
    fahrenheit: -459.67,
    kelvin: 0
  };

  // Toggle clear button visibility based on input
  tempInput.addEventListener("input", () => {
    if (tempInput.value !== "") {
      clearBtn.style.display = "block";
      inputError.textContent = "";
    } else {
      clearBtn.style.display = "none";
    }
  });

  clearBtn.addEventListener("click", () => {
    tempInput.value = "";
    clearBtn.style.display = "none";
    tempInput.focus();
    inputError.textContent = "";
  });

  // Calculate & Convert function
  const performConversion = () => {
    const rawVal = tempInput.value.trim();

    // 1. Numeric Validation
    if (rawVal === "") {
      inputError.textContent = "Please enter a temperature value.";
      tempInput.focus();
      return;
    }

    const value = parseFloat(rawVal);
    if (isNaN(value)) {
      inputError.textContent = "Invalid entry. Please enter a valid numerical value.";
      return;
    }

    inputError.textContent = "";
    const unit = sourceUnit.value;

    // 2. Absolute Zero Boundary Check
    let isBelowAbsoluteZero = false;
    if (unit === "celsius" && value < ABSOLUTE_ZERO.celsius) isBelowAbsoluteZero = true;
    if (unit === "fahrenheit" && value < ABSOLUTE_ZERO.fahrenheit) isBelowAbsoluteZero = true;
    if (unit === "kelvin" && value < ABSOLUTE_ZERO.kelvin) isBelowAbsoluteZero = true;

    if (isBelowAbsoluteZero) {
      alertBox.className = "alert-box warning";
      alertBox.innerHTML = `
        <strong>⚠️ Absolute Zero Violation:</strong> The temperature entered (${value} ${getUnitSymbol(unit)}) 
        is below absolute zero (0 K / -273.15°C / -459.67°F). This is physically impossible in our universe.
      `;
      alertBox.classList.remove("hidden");
    } else {
      alertBox.className = "alert-box hidden";
      alertBox.textContent = "";
    }

    // 3. Mathematical Conversions
    let c, f, k;

    if (unit === "celsius") {
      c = value;
      f = (value * 9) / 5 + 32;
      k = value + 273.15;
    } else if (unit === "fahrenheit") {
      c = ((value - 32) * 5) / 9;
      f = value;
      k = ((value - 32) * 5) / 9 + 273.15;
    } else if (unit === "kelvin") {
      c = value - 273.15;
      f = ((value - 273.15) * 9) / 5 + 32;
      k = value;
    }

    // 4. Render Converted Outputs (rounded to 2 decimal places)
    valCelsius.textContent = c.toFixed(2);
    valFahrenheit.textContent = f.toFixed(2);
    valKelvin.textContent = k.toFixed(2);

    // Highlight source unit tile
    tileCelsius.style.borderColor = unit === "celsius" ? "var(--color-primary)" : "rgba(255, 255, 255, 0.1)";
    tileFahrenheit.style.borderColor = unit === "fahrenheit" ? "var(--color-primary)" : "rgba(255, 255, 255, 0.1)";
    tileKelvin.style.borderColor = unit === "kelvin" ? "var(--color-primary)" : "rgba(255, 255, 255, 0.1)";

    // 5. Determine Thermal State & Fill Thermometer
    updateThermalState(c);
  };

  const getUnitSymbol = (u) => {
    switch (u) {
      case "celsius": return "°C";
      case "fahrenheit": return "°F";
      case "kelvin": return "K";
      default: return "";
    }
  };

  const updateThermalState = (celsius) => {
    let state = "";
    let color = "";
    let percent = 0;

    if (celsius < 0) {
      state = "Freezing / Sub-Zero ❄️";
      color = "#38bdf8";
      percent = Math.max(5, 20 + celsius * 0.5);
    } else if (celsius <= 15) {
      state = "Cool / Chilly 🍃";
      color = "#818cf8";
      percent = 35;
    } else if (celsius <= 28) {
      state = "Comfortable / Mild ☀️";
      color = "#34d399";
      percent = 55;
    } else if (celsius <= 45) {
      state = "Warm / Hot 🔥";
      color = "#f59e0b";
      percent = 75;
    } else if (celsius < 100) {
      state = "Very Hot / Scalding ⚡";
      color = "#f97316";
      percent = 90;
    } else {
      state = "Boiling Point or Above ♨️";
      color = "#ef4444";
      percent = 100;
    }

    stateBadge.textContent = state;
    stateBadge.style.color = color;
    stateBadge.style.backgroundColor = `${color}22`;
    thermometerFill.style.width = `${percent}%`;
  };

  // Reset Function
  const resetConverter = () => {
    tempInput.value = "";
    sourceUnit.value = "celsius";
    clearBtn.style.display = "none";
    inputError.textContent = "";
    alertBox.className = "alert-box hidden";
    alertBox.textContent = "";

    valCelsius.textContent = "--";
    valFahrenheit.textContent = "--";
    valKelvin.textContent = "--";

    tileCelsius.style.borderColor = "rgba(255, 255, 255, 0.1)";
    tileFahrenheit.style.borderColor = "rgba(255, 255, 255, 0.1)";
    tileKelvin.style.borderColor = "rgba(255, 255, 255, 0.1)";

    stateBadge.textContent = "Waiting for input...";
    stateBadge.style.color = "var(--color-text-muted)";
    stateBadge.style.backgroundColor = "rgba(255, 255, 255, 0.08)";
    thermometerFill.style.width = "0%";
    tempInput.focus();
  };

  // Preset Buttons Listener
  presetBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const val = btn.getAttribute("data-val");
      const unit = btn.getAttribute("data-unit");

      tempInput.value = val;
      sourceUnit.value = unit;
      clearBtn.style.display = "block";
      performConversion();
    });
  });

  // Event Listeners
  convertBtn.addEventListener("click", performConversion);
  resetBtn.addEventListener("click", resetConverter);

  tempInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      performConversion();
    }
  });

  sourceUnit.addEventListener("change", () => {
    if (tempInput.value.trim() !== "") {
      performConversion();
    }
  });
});
