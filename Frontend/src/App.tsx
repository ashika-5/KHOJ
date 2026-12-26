
import { BrowserRouter, Routes, Route } from "react-router-dom";

import WebsiteLayout from "./Layout/Website/WebsiteLayout";

// Website Pages
import HomePage from "./Features/Website/HomePage/pages";
import HowItWorksPage from "./Features/Website/HowItWorks/page";
import AboutPage from "./Features/Website/About/page";
import ContactPage from "./Features/Website/Contact/page";
import BlogPage from "./Features/Website/Blogs/page";

// Authentication Pages
import LoginPage from "./Features/Auth/Login/pages";
import RegisterPage from "./Features/Auth/Register/pages";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<WebsiteLayout />}>
          {/* Website Routes */}
          <Route path="/" element={<HomePage />} />
          <Route path="/how-it-works" element={<HowItWorksPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/blogs" element={<BlogPage />} />

          {/* Authentication Routes */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
