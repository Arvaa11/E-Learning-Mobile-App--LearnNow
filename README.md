# LearnNow Mobile App

The mobile version of LearnNow, an e-learning app inspired by Coursera. It is built with React Native and Expo. Course data is sample data and there is no backend.

## Features

- Bottom bar with Explore, Learn, Search and Settings sections
- Course browsing, search and course detail pages
- Enrollment and learning progress
- Lesson video player with playback speed (0.5x to 2x)
- Timestamped notes: add, edit and delete, saved on the device
- Lesson quizzes with a time limit and passing score
- Light, dark and system themes
- Local notification reminders
- Downloads screen (simulated downloads)
- Language preference (English or Urdu / English)

## Tech stack

| Area | Tool |
| --- | --- |
| Framework | React Native, Expo SDK 58 |
| Language | TypeScript |
| Navigation | React Navigation 7 (native stack) with a custom bottom bar |
| State | Zustand |
| Storage | AsyncStorage |
| Video | expo-video |
| Notifications | Expo Notifications (local) |

## Getting started

You need Node.js (a current LTS version), and Expo Go on your phone.

```bash
git clone https://github.com/Arvaa11/E-Learning-Mobile-App--LearnNow.git
cd E-Learning-Mobile-App--LearnNow
npm install
npx expo start
```

Connect the phone and computer to the same Wi-Fi, then scan the QR code with Expo Go. If the connection fails, run `npx expo start --tunnel`.

## Project structure

```
├── App.tsx            # Navigation and app setup
├── assets/            # Images and lesson video
└── src/
    ├── components/    # Shared UI and bottom bar
    ├── data/          # Courses and video source
    ├── hooks/         # Custom hooks
    ├── screens/       # App screens
    ├── store/         # Zustand stores
    ├── types.ts       # Shared types
    └── theme.ts       # Light and dark colours
```

## Known limitations

- Lessons have no Download button yet, so the Downloads screen stays empty
- No drawer navigation or React Navigation bottom tabs
- No offline course caching or offline indicator
- All lessons use the same sample video
- The language preference does not translate the app

## Author

[Arvaa11](https://github.com/Arvaa11)
