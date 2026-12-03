# Pay Calculator (React Native)

COMP3074 - Mobile Application Development I, Assignment 2
Mjd Arow - Student ID 101513153

## What the app does

A pay calculator built with React Native and Expo. The user enters the hours worked, the hourly rate and a tax rate (as a percentage, e.g. `13`). The app works out regular pay, overtime pay, total pay and tax, then shows them in a results card as currency with 2 decimals.

- **Main screen (Pay Calculator):** three numeric inputs, a **Calculate** button and a **Clear** button. Invalid input (empty, not a number, negative, or tax outside 0-100) shows a red message under that field and nothing is calculated.
- **About screen:** student name, student ID and course.
- **Navigation:** a drawer (hamburger icon) with "Pay Calculator" and "About". The Main screen header also has an **About** button. From About you can return with the drawer, the **Back to Pay Calculator** button, or the Android back button.

## Formulas

Tax rate is entered as a percentage and converted in code: `taxRate = taxPercent / 100`.

| Case | Pay | Overtime Pay |
|---|---|---|
| hours <= 40 | `hours * hourlyRate` | `0` |
| hours > 40 | `40 * hourlyRate` | `(hours - 40) * hourlyRate * 1.5` |

- `totalPay = pay + overtimePay`
- `tax = pay * taxRate` (tax is on regular pay, as given in the assignment handout)

Example: 45 hours at $20/h with 13% tax gives Pay $800.00, Overtime Pay $150.00, Total Pay $950.00, Tax $104.00.

## How to run on the Android Emulator

1. Install Node.js (LTS) and Android Studio, then start an emulator (e.g. Pixel 7) from Android Studio's Device Manager.
2. In the project folder, install the dependencies:

   ```bash
   npm install
   ```

3. Start the app on the emulator:

   ```bash
   npx expo start --android
   ```

   This starts the Expo dev server and opens the app in Expo Go on the emulator. Press `r` in the terminal to reload.

## Project structure

```
Assignment2/
├── App.js                  NavigationContainer + drawer navigator (Main, About)
├── index.js                Entry point (registers App)
├── app.json                Expo config (app name "Pay Calculator")
├── package.json            Dependencies and scripts
├── screens/
│   ├── MainScreen.js       Inputs, validation, Calculate/Clear, results card
│   └── AboutScreen.js      Name, student ID, course, back button
├── utils/
│   └── payCalculator.js    calculatePay(hours, hourlyRate, taxPercent)
└── assets/                 App icons and splash image
```

## Built with

- Expo SDK 58, React Native 0.88, React 19
- React Navigation 7 (`@react-navigation/native`, `@react-navigation/drawer`)
- `react-native-gesture-handler`, `react-native-reanimated`, `react-native-worklets`, `react-native-screens`, `react-native-safe-area-context` (required by the drawer)
