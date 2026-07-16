import { StyleSheet } from 'react-native-unistyles';

const lightTheme = {
  colors: {
    background: '#ffffff',
    foreground: '#0a0a0a',
    primary: '#FF6C00',
    card: '#ffffff',
    cardForeground: '#0a0a0a',
    muted: '#f5f5f5',
    mutedForeground: '#737373',
    border: '#e5e5e5',
    danger: '#ef4444',
  },
};

const darkTheme = {
  colors: {
    background: '#0a0a0a',
    foreground: '#fafafa',
    primary: '#FF6C00',
    card: '#171717',
    cardForeground: '#fafafa',
    muted: '#262626',
    mutedForeground: '#a3a3a3',
    border: '#404040',
    danger: '#ef4444',
  },
};

type AppThemes = {
  light: typeof lightTheme;
  dark: typeof darkTheme;
};

declare module 'react-native-unistyles' {

  export type UnistylesThemes = {} & AppThemes;
}

StyleSheet.configure({
  themes: {
    light: lightTheme,
    dark: darkTheme,
  },
  settings: {
    adaptiveThemes: true,
  },
});
