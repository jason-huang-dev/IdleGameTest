import { createTheme } from "@mui/material/styles";

export const theme = createTheme({
  palette: {
    mode: "dark",
    primary: { main: "#d6b25e" },   // gold accent
    secondary: { main: "#6aa6ff" }, // mana-ish accent
    background: {
      default: "#0b0f14",
      paper: "rgba(20, 26, 34, 0.85)",
    },
  },
  shape: { borderRadius: 12 },
  typography: {
    fontFamily: ["Inter", "system-ui", "Segoe UI", "Roboto", "Arial"].join(","),
  },
});
