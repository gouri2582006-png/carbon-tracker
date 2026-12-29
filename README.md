#  EcoTrack – Carbon Footprint Tracker

**Track your impact. Reduce your footprint. Protect our planet.**

EcoTrack is a web-based carbon footprint tracking application that helps users estimate their daily CO₂ emissions based on everyday activities such as transportation, electricity consumption, and food habits.

The application provides personalized sustainability recommendations and allows users to monitor changes in their estimated carbon footprint over time.

## Features

- **Carbon Footprint Calculator:** Estimate daily carbon emissions based on three activity categories.
- **Transportation Tracking:** Calculate estimated emissions from daily travel.
- **Electricity Tracking:** Estimate emissions from household electricity consumption.
- **Food Impact Tracking:** Include daily meals in your footprint estimate.
- **Emission Breakdown:** View category-wise and total CO₂ emissions.
- **Personalized Recommendations:** Identify the activity contributing the most to your estimated footprint.
- **Progress Tracking:** Compare current and previous calculations.
- **Calculation History:** View your five most recent calculations.
- **Local Storage:** Retain calculation history across browser sessions.
- **Responsive Interface:** Navigate the application through its different sections.

## Tech Stack

| Technology | Purpose |
|---|---|
| HTML5 | Application structure |
| CSS3 | Styling and layout |
| JavaScript | Calculations and application logic |
| Browser LocalStorage | Saving calculation history |

## 📸 Application Screenshots

Add your application screenshots here after uploading them to the `screenshots` folder.

```text
screenshots/
├── dashboard.png
├── calculator.png
├── insights.png
└── progress.png
```

![EcoTrack Dashboard](screenshots/dashboard.png)

## ⚙️ Getting Started

### Prerequisites

- A modern web browser
- Git (optional)

### Installation

1. Clone the repository:

```bash
git clone https://github.com/gouri2582006-png/carbon-tracker.git
```

2. Navigate to the project folder:

```bash
cd carbon-tracker
```

3. Open the `carbon footprint tracker` folder.

4. Open `index.html` in your browser.

No additional dependencies or build tools are required.

## Carbon Calculation

EcoTrack uses simplified emission factors for estimating daily emissions:

| Activity | Emission Factor |
|---|---|
| Transportation | 0.21 kg CO₂ / km |
| Electricity | 0.4 kg CO₂ / kWh |
| Food | 1.5 kg CO₂ / meal |

**Estimated Daily Footprint:**

```text
Total CO₂ =
(Transportation × 0.21) +
(Electricity × 0.4) +
(Food × 1.5)
```

*Note: These are simplified illustrative factors used by the application, not precise or location-specific scientific measurements.*

##  Project Structure

```text
carbon-tracker/
│
└── carbon footprint tracker/
    ├── index.html
    ├── style.css
    ├── script.js
    ├── README.md
    └── screenshots/
```

## 🎯 Project Objective

The objective of EcoTrack is to encourage environmental awareness by helping individuals understand
