import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { ThemeProvider, CssBaseline } from "@mui/material";
import { theme } from "./theme";
import WizardIdlePage from "../pages/WizardIdlePage";

export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <BrowserRouter>
        <Routes>
          <Route path="/wizard-idle" element={<WizardIdlePage />} />
          <Route path="*" element={<Navigate to="/wizard-idle" replace />} />
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}
