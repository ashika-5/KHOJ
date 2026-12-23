import { Outlet } from "react-router-dom";

import Header from "./components/Header";
import Footer from "./components/Footer";

function WebsiteLayout() {
  return (
    <div className="min-h-screen flex flex-col">

      {/* Common Header */}
      <Header />

      {/* Individual Page Content */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* Common Footer */}
      <Footer />

    </div>
  );
}

export default WebsiteLayout;