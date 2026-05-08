# Jot. - Minimalist Notes App

Jot is a beautifully designed, offline-first, minimalist journaling and note-taking application built with React Native and Expo. It empowers users to capture their thoughts, ideas, and daily reflections seamlessly, with features like offline persistence, theming, multi-language support, and AI-powered enhancements.

## ✨ Features

- **Offline-First Architecture**: Seamlessly read, create, edit, and delete notes without an internet connection using `expo-sqlite` for robust local database storage.
- **Persistent Sessions**: User authentication and app state are securely persisted using `@react-native-async-storage/async-storage`.
- **AI Integration**: Powered by `@google/generative-ai`, allowing for smart note generation, summarization, and intelligent writing assistance.
- **Theming System**: Complete light and dark mode support with a centralized theming engine (`ThemeContext`).
- **Multi-Language Support**: Fully localized with an easily extendable language switching mechanism (`LanguageContext`).
- **Secure Authentication**: Built-in user authentication flow (`AuthContext`).
- **Haptic Feedback**: Enhanced user experience with subtle micro-interactions using `expo-haptics`.
- **Smooth Navigation**: Intuitive routing and screen transitions using React Navigation (`@react-navigation/native-stack`).

## 🛠️ Tech Stack

- **Framework**: React Native with [Expo](https://expo.dev/)
- **Navigation**: React Navigation
- **Storage**: Expo SQLite & React Native Async Storage
- **AI**: Google Generative AI SDK
- **Styling**: Context API based theming (Custom implementations)

## 🚀 Getting Started

### Prerequisites
- Node.js installed
- Expo CLI (`npm install -g expo-cli`)
- iOS Simulator (Mac only) or Android Studio for emulators
- Expo Go app on your physical device

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/UTKARSH0242/jot.git
   cd jot
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the application:
   ```bash
   npm start
   ```

4. Press `i` to open in iOS simulator, `a` for Android emulator, or scan the QR code with the Expo Go app on your physical device.

## 📂 Project Structure

```
jot/
├── App.js                 # Entry point of the application
├── src/
│   ├── components/        # Reusable UI components
│   ├── constants/         # Theme configurations and constants
│   ├── context/           # React Context (Auth, Notes, Theme, Language)
│   ├── navigation/        # App routing definitions
│   └── screens/           # Individual app screens (Home, Profile, etc.)
└── package.json           # Project dependencies and scripts
```

## 📜 License

This project is licensed under the MIT License.
