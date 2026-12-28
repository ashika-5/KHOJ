
import { Link } from "react-router-dom";
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaLinkedinIn,
} from "react-icons/fa";
import { Heart } from "lucide-react";

function Footer() {
  return (
    <footer className="bg-white border-t border-[#E2E8F0]">

      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 pt-12 pb-7">

        {/* Main Footer */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.2fr_0.8fr_0.9fr_0.8fr_1.7fr] gap-8 lg:gap-7 pb-10">

          {/* Brand Information */}
          <div className="space-y-4">

            <Link to="/" className="inline-block">
              <img
                src="/src/assets/logo.png"
                alt="Khoj Logo"
                className="w-[150px] h-auto object-contain"
              />
            </Link>

            <p className="text-xs text-[#64748B] leading-6 max-w-[200px]">
              Your one-stop platform to discover the best offers,
              discounts and deals from local businesses across Nepal.
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-2.5 pt-1">

              <a
                href="https://www.facebook.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="w-9 h-9 rounded-full border border-[#E2E8F0] flex items-center justify-center text-[#64748B] hover:bg-primary hover:text-white hover:border-primary transition-all"
              >
                <FaFacebookF size={14} />
              </a>

              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 rounded-full border border-[#E2E8F0] flex items-center justify-center text-[#64748B] hover:bg-primary hover:text-white hover:border-primary transition-all"
              >
                <FaInstagram size={14} />
              </a>

              <a
                href="https://www.twitter.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="Twitter"
                className="w-9 h-9 rounded-full border border-[#E2E8F0] flex items-center justify-center text-[#64748B] hover:bg-primary hover:text-white hover:border-primary transition-all"
              >
                <FaTwitter size={14} />
              </a>

              <a
                href="https://www.linkedin.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="w-9 h-9 rounded-full border border-[#E2E8F0] flex items-center justify-center text-[#64748B] hover:bg-primary hover:text-white hover:border-primary transition-all"
              >
                <FaLinkedinIn size={14} />
              </a>

            </div>
          </div>

          {/* Quick Links */}
          <div>

            <h3 className="text-sm font-semibold text-[#0F172A] mb-5">
              Quick Links
            </h3>

            <ul className="space-y-3 text-xs text-[#64748B]">

              <li>
                <Link to="/" className="hover:text-primary transition-colors">
                  Home
                </Link>
              </li>

              <li>
                <Link to="/browse-offers" className="hover:text-primary transition-colors">
                  Browse Offers
                </Link>
              </li>

              <li>
                <Link to="/about" className="hover:text-primary transition-colors">
                  About Us
                </Link>
              </li>

              <li>
                <Link to="/contact" className="hover:text-primary transition-colors">
                  Contact Us
                </Link>
              </li>

            </ul>
          </div>

          {/* Categories */}
          <div>

            <h3 className="text-sm font-semibold text-[#0F172A] mb-5">
              Categories
            </h3>

            <ul className="space-y-3 text-xs text-[#64748B]">

              <li>
                <Link to="/browse-offers" className="hover:text-primary transition-colors">
                  Food & Drink
                </Link>
              </li>

              <li>
                <Link to="/browse-offers" className="hover:text-primary transition-colors">
                  Fashion
                </Link>
              </li>

              <li>
                <Link to="/browse-offers" className="hover:text-primary transition-colors">
                  Electronics
                </Link>
              </li>

              <li>
                <Link to="/browse-offers" className="hover:text-primary transition-colors">
                  Travel
                </Link>
              </li>

              <li>
                <Link to="/browse-offers" className="hover:text-primary transition-colors">
                  Beauty
                </Link>
              </li>

              <li>
                <Link to="/browse-offers" className="hover:text-primary transition-colors">
                  Health & Fitness
                </Link>
              </li>

            </ul>
          </div>

          {/* Company */}
          <div>

            <h3 className="text-sm font-semibold text-[#0F172A] mb-5">
              Company
            </h3>

            <ul className="space-y-3 text-xs text-[#64748B]">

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
                <Link to="/blogs" className="hover:text-primary transition-colors">
                  Blogs
                </Link>
              </li>

              <li>
                <Link to="/login" className="hover:text-primary transition-colors">
                  Login
                </Link>
              </li>

              <li>
                <Link to="/signup" className="hover:text-primary transition-colors">
                  Sign Up
                </Link>
              </li>

            </ul>
          </div>

          {/* Newsletter */}
          <div className="min-w-0">

            <h3 className="text-sm font-semibold text-[#0F172A] mb-5">
              Subscribe to our newsletter
            </h3>

            <p className="text-xs text-[#64748B] leading-6 mb-5 max-w-sm">
              Get the latest offers and updates delivered straight to your inbox.
            </p>

            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex w-full items-center"
            >
              <input
                type="email"
                placeholder="Enter your email"
                required
                className="min-w-0 flex-1 h-11 rounded-l-lg border border-[#E2E8F0] px-3 text-xs text-[#334155] outline-none focus:border-primary transition-colors"
              />

              <button
                type="submit"
                className="h-11 shrink-0 rounded-r-lg bg-primary px-4 text-xs font-semibold text-white hover:opacity-90 transition-opacity"
              >
                Subscribe
              </button>
            </form>

          </div>

        </div>

        {/* Bottom Footer */}
        <div className="border-t border-[#E2E8F0] pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">

          <p className="text-xs text-[#64748B] text-center">
            © {new Date().getFullYear()} Khoj. All rights reserved.
          </p>

          <p className="text-xs text-[#64748B] flex items-center gap-1.5">
            Designed with
            <Heart
              size={13}
              fill="#ED1C24"
              stroke="#ED1C24"
            />
            for smart shoppers
          </p>

        </div>

      </div>
    </footer>
  );
}

export default Footer;
