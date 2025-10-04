# 💹 Investment & SIP Comparison App

A **Flask + JavaScript-based web app** that allows users to compare **bank interest rates** and calculate **SIP (Systematic Investment Plan) returns**.  
This app helps users make better financial decisions by analyzing **FD rates, Savings rates**, and SIP growth projections.

---

## 🚀 Features
- 🏦 Compare **Fixed Deposit & Savings rates** across banks  
- 📂 Fetch live bank rate data from `data.json` via Flask API  
- 📈 SIP Calculator:
  - Input **Monthly Investment, Duration, Expected Return Rate**
  - Calculate **Maturity Amount**
  - Suggests the **closest matching bank rate**  
- 🎨 Clean & responsive UI with `HTML + CSS + JS`

---

## 🛠️ Tech Stack
- **Backend:** Flask (Python), JSON API  
- **Frontend:** HTML, CSS, JavaScript  
- **Data:** `data.json` (Bank rates)  

---

## 📂 Project Structure
investment-comparison-app/
│── app.py # Flask backend
│── data.json # Bank interest rate data
│── templates/
│ └── index.html # Main UI
│── static/
│ ├── script.js # SIP Calculator logic
│ └── style.css # Styling
│── README.md # Documentation