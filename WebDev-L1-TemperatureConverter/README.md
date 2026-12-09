# OIBSIP · Web Development & Designing — Level 1 Task 3
## Project Name: ThermoConvert Pro — Interactive Temperature Converter

### 📌 Overview
This repository folder contains the complete, interactive **ThermoConvert Pro** web application developed for the Oasis Infobyte Student Internship Program (OIBSIP) Task List. It delivers precise two-way conversions across Celsius, Fahrenheit, and Kelvin, enforces absolute zero thermodynamic validation, and provides dynamic visual thermal indicators.

---

### 🚀 Tech Stack
- **HTML5:** Semantic form inputs, custom unit select elements, results dashboard
- **CSS3:** Glassmorphism UI, CSS Grid / Flexbox layout, dynamic thermometer progress indicator, mobile-responsive media queries
- **JavaScript (Vanilla ES6+):** Pure client-side mathematical algorithms, input sanitation, absolute zero boundary assertions, preset listeners, dynamic DOM manipulation

---

### ✅ Feature Checklist Verification
| Requirement | Status | Implementation Details |
| :--- | :---: | :--- |
| **Numeric Input Field** | ✅ Completed | Number input field with step support, floating-point parsing, empty check, and non-numeric validation warning. |
| **Unit Selector (Input)** | ✅ Completed | Dropdown menu allowing selection between Celsius (°C), Fahrenheit (°F), and Kelvin (K). |
| **Simultaneous Output Units** | ✅ Completed | Auto-calculates and renders converted values across Celsius, Fahrenheit, and Kelvin in parallel on clean dashboard tiles. |
| **Convert Button** | ✅ Completed | Interactive primary button triggering instant calculation on click or via keyboard Enter key. |
| **Result Display Area** | ✅ Completed | Dedicated result tiles formatted to 2 decimal places with clear unit badges. |
| **Edge Case: Absolute Zero Handling** | ✅ Completed | Alerts users with a prominent warning banner when entering values below absolute zero (−273.15°C / −459.67°F / 0 K). |
| **Clean Centered UI** | ✅ Completed | Centered card layout with responsive styling, dark theme, and high-contrast labels. |
| **Bonus Features** | ✅ Completed | Quick-presets (Freezing, Room, Body, Boiling), real-time thermal state badge (Freezing, Cool, Mild, Hot, Boiling), visual thermometer bar, and reset/clear controls. |

---

### 📐 Conversion Mathematical Formulas
- **Celsius to Fahrenheit:** \( °F = (°C \times \frac{9}{5}) + 32 \)
- **Celsius to Kelvin:** \( K = °C + 273.15 \)
- **Fahrenheit to Celsius:** \( °C = (°F - 32) \times \frac{5}{9} \)
- **Fahrenheit to Kelvin:** \( K = \left((°F - 32) \times \frac{5}{9}\right) + 273.15 \)
- **Kelvin to Celsius:** \( °C = K - 273.15 \)
- **Kelvin to Fahrenheit:** \( °F = \left((K - 273.15) \times \frac{9}{5}\right) + 32 \)

---

### 📂 Folder Structure
```text
WebDev-L1-TemperatureConverter/
├── index.html        # Interactive user interface
├── style.css         # Glassmorphism styling, thermometer bar, responsive layout
├── script.js         # Mathematical conversion engine, absolute zero guard, DOM updates
└── README.md         # Detailed task documentation
```

---

### 💻 How to Run Locally
1. Navigate to the project directory:
   ```bash
   cd OIBSIP/WebDev-L1-TemperatureConverter
   ```
2. Open `index.html` in your web browser. Everything executes locally in real time.

---

### 🎥 Demo Video Guide (Oasis Infobyte Requirements)
- **First 2 Seconds:** Display a static title card containing:
  1. Intern Name: *[Your Full Name]*
  2. Assigned Track: *Web Development & Designing*
  3. Task Title: *Level 1 — Task 3: Temperature Converter Website*
- **Demo Walkthrough:** Input standard temperatures (e.g. 100°C), switch source units, click through the presets, test the absolute zero boundary (e.g. -300°C) to show the warning banner, and showcase the dynamic thermal state changes.
