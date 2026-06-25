import { createTheme } from "@mui/material/styles";

const muiTheme = createTheme({
  palette: {
    mode: "light",
    primary: {
      main: "#a65f46",
      light: "#c8856f",
      dark: "#83432e",
      contrastText: "#ffffff",
    },
    secondary: {
      main: "#ded0b6",
      light: "#f7f4ef",
      dark: "#b5a488",
      contrastText: "#3e3636",
    },
    background: {
      default: "#faf8f5",
      paper: "#ffffff",
    },
    text: {
      primary: "#3e3636",
      secondary: "#8d8078",
    },
    error: {
      main: "#b23b3b",
    },
    warning: {
      main: "#e5a93c",
    },
    accent: {
      main: "#4a6b5d",
      contrastText: "#ffffff",
    },
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    h1: { fontWeight: 700, color: "#3e3636" },
    h2: { fontWeight: 700, color: "#3e3636" },
    h3: { fontWeight: 600, color: "#3e3636" },
    h4: { fontWeight: 600, color: "#3e3636" },
    h5: { fontWeight: 600, color: "#3e3636" },
    h6: { fontWeight: 600, color: "#3e3636" },
    subtitle1: { color: "#3e3636" },
    body1: { color: "#3e3636", lineHeight: 1.6 },
    button: { textTransform: "none", fontWeight: 500 },
  },
  shape: {
    borderRadius: 12,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          padding: "8px 20px",
          boxShadow: "none",
          "&:hover": {
            boxShadow: "none",
          },
        },
        containedPrimary: {
          "&:hover": {
            backgroundColor: "#83432e",
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          boxShadow: "0px 1px 3px rgba(0, 0, 0, 0.05)",
          border: "1px solid #eaddca",
        },
      },
    },
  },
});

export default muiTheme;
