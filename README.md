# Passport 🌍

A cross-platform country discovery application built with **React Native CLI** and **TypeScript** for the IN3210 Mobile Applications Development – Assignment 2.

Passport lets users discover countries using data from the REST Countries API, search and filter the country list, view country details, and save countries to a persistent travel wishlist.

## Features

### Authentication
- User registration and login using the DummyJSON authentication API.
- Form validation with React Hook Form and Zod.
- Secure authentication-token storage using `react-native-keychain`.
- Session restoration on app launch and logout support.

### Country discovery
- Browse countries retrieved from the REST Countries API.
- Search countries with debounced input, avoiding a filter operation on every keystroke.
- Narrow results using filter chips, including region-based filtering.
- Clear empty, loading, and error states.
- Open a dedicated details screen for a selected country.

### Favourites / travel wishlist
- Add or remove countries from favourites.
- View saved countries in the Favourites tab.
- Persist favourites across app restarts using AsyncStorage.

### Profile and appearance
- View the signed-in user's profile.
- Switch the application theme.
- Persist the selected theme across app restarts.

## Technology stack

| Area | Technologies |
|---|---|
| Mobile framework | React Native 0.89, React 19 |
| Language | TypeScript |
| Development workflow | React Native CLI |
| Navigation | React Navigation 7 (native stack and bottom tabs) |
| State management | Redux Toolkit, React Redux |
| API integration | RTK Query |
| Authentication API | DummyJSON |
| Countries API | REST Countries API |
| Secure token storage | `react-native-keychain` |
| Local persistence | `@react-native-async-storage/async-storage` |
| Forms and validation | React Hook Form, Zod, `@hookform/resolvers` |
| Icons | React Native Vector Icons – Feather |
| Testing | Jest, React Native Testing Library |

## Architecture overview

The application uses a **feature-based structure**. Each feature keeps its related API logic, Redux state, screens, components, hooks, and types close together. Shared UI components, utilities, storage helpers, navigation, and theme definitions are kept in separate shared folders.

```text
src/
├── app/                 # App bootstrap, Redux store, hooks and middleware
├── config/              # API configuration
├── features/
│   ├── auth/            # Login, registration, authentication API and state
│   ├── countries/       # Countries API, models, search, filters and screens
│   ├── favourites/      # Favourites state, persistence and UI
│   ├── profile/         # Profile screen
│   └── settings/        # Theme settings and persistence
├── navigation/          # Auth flow, tab navigation and feature stacks
├── shared/              # Reusable components, storage and utilities
└── theme/               # Colours, spacing, typography and theme provider
```

### State management and data flow

- **Redux Toolkit** provides the central application store and feature state.
- **RTK Query** manages API endpoints and server-data fetching for authentication and countries.
- Feature slices manage client-side state such as favourites and theme settings.
- AsyncStorage is used for non-sensitive persisted application data, including favourites and theme preferences.
- Authentication credentials are stored separately using `react-native-keychain`; tokens are not stored in AsyncStorage.
- During application bootstrap, persisted favourites and theme preferences are hydrated and the authentication session is restored before the main application flow is selected.

## Key decisions

1. **Redux Toolkit with RTK Query:** Redux Toolkit gives the application a predictable shared state structure. RTK Query is used for API communication so request handling and server data remain separate from screen components. Feature slices are used for client-side state such as favourites and theme preferences.

2. **Feature-based folder structure:** Authentication, countries, favourites, profile, and settings are separated into feature folders. This keeps related screens, API logic, state, and types together, making the code easier to navigate, test, and extend.

3. **Separate storage for sensitive and non-sensitive data:** Authentication tokens are stored with `react-native-keychain`, while favourites and theme preferences use AsyncStorage. This avoids placing authentication tokens in ordinary application storage.

4. **Debounced search and composable filters:** Country search is debounced so filtering does not run on every keystroke. Filter chips provide an additional way to narrow the country list, and the search/filter logic is kept outside the screen component for easier testing and reuse.

5. **Typed navigation:** React Navigation route parameter types are defined centrally so navigation between the authentication flow, tabs, country list, and details screens is more predictable.

## Getting started

### Prerequisites

Install the following before running the application:

- Node.js (LTS recommended)
- npm
- JDK compatible with the Android Gradle configuration
- Android Studio and Android SDK
- Android emulator or a physical Android device
- React Native CLI development environment

For iOS development, a Mac with Xcode and CocoaPods is required.

### 1. Clone the repository

```bash
git clone https://github.com/Poornasayuranga/Mobile-Application-Project.git
cd Mobile-Application-Project
```

### 2. Install dependencies

```bash
npm install
```

The project's post-install script creates `src/config/apiKeys.ts` from `src/config/apiKeys.example.ts` when the local configuration file does not exist.

### 3. Configure the REST Countries API key

Open:

```text
src/config/apiKeys.ts
```

Add your own REST Countries API key according to the structure in `src/config/apiKeys.example.ts`.

**Important:** `src/config/apiKeys.ts` is intentionally excluded from Git. Do not commit API keys or other secrets. Each developer must configure their own local key.

### 4. Start Metro

```bash
npm start
```

### 5. Run on Android

In another terminal:

```bash
npm run android
```

Make sure an Android emulator is running or a physical Android device is connected with USB debugging enabled.

### 6. Run on iOS

On macOS, install CocoaPods dependencies and run the app:

```bash
cd ios
pod install
cd ..
npm run ios
```

## Available scripts

Run `npm run` to see the scripts configured in `package.json`. Common project commands include:

```bash
npm start
npm run android
npm run ios
npm test
npm run typecheck
npm run lint
```

## Screenshots

Add application screenshots to `docs/screenshots/` and keep the filenames below, or update the paths in this section to match the screenshots you add.

| Screen / feature | Screenshot |
|---|---|
| Login | `docs/screenshots/login.png` |
| Home / country discovery | `docs/screenshots/home.png` |
| Country details | `docs/screenshots/details.png` |
| Favourites | `docs/screenshots/favourites.png` |
| Smart search and filters | `docs/screenshots/smart-search.png` |

<!-- Add screenshots to docs/screenshots/ using the filenames listed above. -->

## Project documentation

- [Demo script](docs/DEMO_SCRIPT.md)
- [AI usage declaration](AI_USAGE.md) — add this file before final submission, as required by the assignment brief.

## Assignment context

This project was developed for **IN3210 – Mobile Applications Development, Assignment 2: Build Your Own Discovery App**. The assignment requires a React Native discovery application with authentication, API-backed browsing, item details, persistent favourites, navigation, state management, testing, and a README documenting architecture and key decisions.

## Security notes

- Never commit `src/config/apiKeys.ts`, authentication tokens, or other credentials.
- Keep secrets in local configuration and provide placeholders or example configuration files for the repository.
- Authentication tokens are stored using Keychain rather than AsyncStorage.
