import { BrowserRouter, Routes, Route } from "react-router-dom";

import WebsiteLayout from "./Layout/Website/WebsiteLayout";

// Website Pages
// import HomePage from "./Features/Website/HomePage/pages/HomePage";
// import AboutPage from "./Features/Website/About/pages/AboutPage";
// import ContactPage from "./Features/Website/Contact/pages/ContactPage";
// import BlogsPage from "./Features/Website/Blogs/pages/BlogsPage";
// import HowItWorksPage from "./Features/Website/HowItWorks/pages/HowItWorksPage";

// Authentication Pages
import LoginPage from "./Features/Auth/Login/pages/LoginPage";
import RegisterPage from "./Features/Auth/Register/pages/RegisterPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route element={<WebsiteLayout />}>
          {/* <Route path="/" element={<HomePage />} />
          <Route path="/browse-offers" element={<HomePage />} />
          <Route path="/how-it-works" element={<HowItWorksPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/blogs" element={<BlogsPage />} /> */}

          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
        </Route>

      </Routes>
    </BrowserRouter>
  );
}

export default App;