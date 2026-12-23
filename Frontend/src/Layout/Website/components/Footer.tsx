import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="bg-secondary border-t border-border">

      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 pt-14 pb-8">

        {/* Footer Main Content */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12">

          {/* Brand Information */}
          <div className="space-y-4">

            <Link to="/" className="inline-block">
              <img
                src="/src/assets/logo.png"
                alt="Khoj Logo"
                className="w-[125px] h-auto object-contain"
              />
            </Link>

            <p className="text-sm text-text-secondary leading-7 max-w-xs">
              Discover the best deals and offers from trusted businesses
              across Nepal. Save more and support local businesses with Khoj.
            </p>

          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-base font-semibold text-text-primary mb-5">
              Quick Links
            </h3>

            <ul className="space-y-3 text-sm text-text-secondary">

              <li>
                <Link to="/" className="hover:text-primary transition-colors">
                  Home
                </Link>
              </li>

              <li>
                <Link to="/about" className="hover:text-primary transition-colors">
                  About Us
                </Link>
              </li>

              <li>
                <Link to="/how-it-works" className="hover:text-primary transition-colors">
                  How It Works
                </Link>
              </li>

              <li>
                <Link to="/contact" className="hover:text-primary transition-colors">
                  Contact Us
                </Link>
              </li>

              <li>
                <Link to="/blogs" className="hover:text-primary transition-colors">
                  Blogs
                </Link>
              </li>

            </ul>
          </div>

          {/* Explore */}
          <div>
            <h3 className="text-base font-semibold text-text-primary mb-5">
              Explore
            </h3>

            <ul className="space-y-3 text-sm text-text-secondary">

              <li>
                <Link to="/browse-offers" className="hover:text-primary transition-colors">
                  Browse Offers
                </Link>
              </li>

              <li>
                <Link to="/browse-offers" className="hover:text-primary transition-colors">
                  Food & Restaurants
                </Link>
              </li>

              <li>
                <Link to="/browse-offers" className="hover:text-primary transition-colors">
                  Fashion & Lifestyle
                </Link>
              </li>

              <li>
                <Link to="/browse-offers" className="hover:text-primary transition-colors">
                  Hotels & Travel
                </Link>
              </li>

              <li>
                <Link to="/browse-offers" className="hover:text-primary transition-colors">
                  Electronics
                </Link>
              </li>

            </ul>
          </div>

          {/* Contact Information */}
          <div>
            <h3 className="text-base font-semibold text-text-primary mb-5">
              Get in Touch
            </h3>

            <ul className="space-y-4 text-sm text-text-secondary">

              <li>
                <span className="block text-text-primary font-medium mb-1">
                  Email
                </span>
                info@khoj.com.np
              </li>

              <li>
                <span className="block text-text-primary font-medium mb-1">
                  Location
                </span>
                Nepal
              </li>

              <li>
                <span className="block text-text-primary font-medium mb-1">
                  Follow Us
                </span>

                <div className="flex items-center gap-4 mt-3">
                  <a
                    href="https://www.facebook.com/"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Facebook"
                    className="hover:text-primary transition-colors"
                  >
                    Facebook
                  </a>

                  <a
                    href="https://www.instagram.com/"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Instagram"
                    className="hover:text-primary transition-colors"
                  >
                    Instagram
                  </a>
                </div>
              </li>

            </ul>
          </div>

        </div>

        {/* Copyright */}
        <div className="border-t border-border pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">

          <p className="text-xs text-text-secondary text-center">
            © {new Date().getFullYear()} Khoj. All rights reserved.
          </p>

          <p className="text-xs text-text-secondary">
            Made with care in Nepal.
          </p>

        </div>

      </div>
    </footer>
  );
}

export default Footer;