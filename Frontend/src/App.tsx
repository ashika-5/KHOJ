
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import WebsiteLayout from "./Layout/Website/WebsiteLayout";

// Authentication Pages
import LoginPage from "./Features/Auth/Login/pages/LoginPage";
import RegisterPage from "./Features/Auth/Register/pages";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<WebsiteLayout />}>
          <Route path="/" element={<Navigate to="/login" replace />} />

          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
