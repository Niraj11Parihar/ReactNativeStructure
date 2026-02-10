# Professional React Native Expo Architecture

This project follows the "Gold Standard" architecture for professional React Native applications.

## 📁 File Structure

- `.assets/`: Local fonts, images, and brand assets.
- `src/components/`: Reusable UI elements.
    - `common/`: App-wide buttons, inputs, etc.
    - `modals/`: Shared popup/overlay components.
    - `specific/`: Components unique to one feature.
- `src/navigation/`: Navigation logic (React Navigation).
- `src/screens/`: Screen components grouped by feature (Auth, Home, etc.).
- `src/store/`: Redux Toolkit state management.
- `src/config/`: API clients, constants, env variables.
- `src/hooks/`: Custom React hooks.
- `src/utils/`: Pure functions, theme, and responsiveness utilities.
- `src/svg/`: SVG icons as React components.

## 🚀 Navigation Strategy

A 3-layer approach:
1. **AppNavigator**: Root switcher (Auth Gate & Global Overlays).
2. **MainNavigator**: Drawer for the main app experience.
3. **TabNavigator**: Core bottom bar navigation.

## 📱 Responsive Design

Uses a scaling utility in `src/utils/Dimensions.js` (SW, SH, SF) to ensure consistency across devices.

## 🛠️ State Management

Powered by **Redux Toolkit** using modular slices.

## 🌐 API Layer

Centralized Axios client in `src/config/restClient.js` with automatic token injection.
