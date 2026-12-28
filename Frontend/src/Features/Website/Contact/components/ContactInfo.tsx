import React from "react";
import {
  Headphones,
  Mail,
  Phone,
  MapPin,
  Share2,
  // Facebook,
  // Instagram,
  // Linkedin,
} from "lucide-react";

const ContactInfo: React.FC = () => {
  return (
    <div className="rounded-lg border border-gray-300 bg-white p-6 lg:p-7">
      {/* HEADER */}
      <div className="flex items-start gap-4">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#EEF4FF]">
          <Headphones className="h-5 w-5 text-[#2563EB]" />
        </div>

        <div>
          <h2 className="text-xl font-extrabold text-[#0F1F3D]">
            Contact Information
          </h2>

          <p className="mt-1 text-sm text-[#60789B]">
            Choose the best way to reach us.
          </p>
        </div>
      </div>

      <div className="mt-6 divide-y divide-gray-300">
        {/* EMAIL */}
        <div className="flex gap-4 py-4 first:pt-0">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#EEF4FF]">
            <Mail className="h-4 w-4 text-[#2563EB]" />
          </div>

          <div>
            <h3 className="text-sm font-bold text-[#0F1F3D]">Email Us</h3>

            <a
              href="mailto:support@nepsave.com"
              className="mt-1 block text-sm font-medium text-primary"
            >
              support@khoj.com
            </a>

            <p className="mt-1 text-xs text-[#60789B]">
              We reply within 24 hours.
            </p>
          </div>
        </div>

        {/* PHONE */}
        <div className="flex gap-4 py-4">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#EEF4FF]">
            <Phone className="h-4 w-4 text-[#2563EB]" />
          </div>

          <div>
            <h3 className="text-sm font-bold text-[#0F1F3D]">Call Us</h3>

            <a
              href="tel:+9779801234567"
              className="mt-1 block text-sm font-medium text-primary"
            >
              +977 9801234567
            </a>

            <p className="mt-1 text-xs text-[#60789B]">
              Mon – Fri, 9:00 AM – 6:00 PM
            </p>
          </div>
        </div>

        {/* LOCATION */}
        <div className="flex gap-4 py-4">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#EEF4FF]">
            <MapPin className="h-4 w-4 text-[#2563EB]" />
          </div>

          <div>
            <h3 className="text-sm font-bold text-[#0F1F3D]">Location</h3>

            <p className="mt-1 text-sm font-medium text-primary">
              Itahari, Nepal
            </p>

            <p className="mt-1 text-xs text-[#60789B]">
              Bagmati Province, Kathmandu
            </p>
          </div>
        </div>

        {/* SOCIAL */}
        <div className="flex gap-4 pt-4">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#EEF4FF]">
            <Share2 className="h-4 w-4 text-[#2563EB]" />
          </div>

          <div>
            <h3 className="text-sm font-bold text-[#0F1F3D]">Follow Us</h3>

            <div className="mt-3 flex items-center gap-4">
              <a
                href="#"
                className="text-[#2563EB] transition hover:text-[#1D4ED8]"
              >
                {/* <Facebook className="h-5 w-5" /> */}
              </a>

              <a
                href="#"
                className="text-[#2563EB] transition hover:text-[#1D4ED8]"
              >
                {/* <Instagram className="h-5 w-5" /> */}
              </a>

              <a
                href="#"
                className="text-[#2563EB] transition hover:text-[#1D4ED8]"
              >
                {/* <Linkedin className="h-5 w-5" /> */}
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactInfo;
