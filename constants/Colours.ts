// constants/Colours.ts

export const LightTheme = {
  primary: "#E63946",   // Red (branding color)
  secondary: "#FFFFFF", // White background
  accent: "#FFB703",    // Accent (highlight buttons, icons)
  textDark: "#1D1D1D",  // Primary text
  textLight: "#6C757D", // Secondary text
  border: "#E0E0E0",    // Light border / divider
};

export const DarkTheme = {
  primary: "#E63946",   // Keep branding color consistent
  secondary: "#121212", // Dark background
  accent: "#FFB703",    // Accent (still pops on dark)
  textDark: "#FFFFFF",  // Primary text in dark mode
  textLight: "#B0B0B0", // Secondary text in dark mode
  border: "#2C2C2C",    // Dark border
};

// Default export for convenience (light theme as default)
export default LightTheme;
