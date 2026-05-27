import Link from "next/link";
import React from "react";
import { Mail, MapPin, Phone } from "lucide-react";

function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-gradient-to-b from-white to-gray-50">
      <div className="mx-auto max-w-7xl px-6 py-14">
        {/* TOP SECTION */}
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* BRAND */}
          <div>
            <h2 className="text-2xl font-bold text-gray-900">
              Cygnite Studios
            </h2>

            <p className="mt-4 text-sm leading-7 text-gray-600">
              We craft premium digital experiences through design, development,
              AI solutions, branding, and scalable software systems.
            </p>

            {/* SOCIALS */}
            <div className="mt-6 flex items-center space-x-4">
              <Link
                href="#"
                className="rounded-xl border border-gray-200 bg-white p-3 text-gray-600 shadow-sm transition hover:-translate-y-1 hover:text-black"
              >
                {/* <Instagram size={18} /> */}
              </Link>

              <Link
                href="#"
                className="rounded-xl border border-gray-200 bg-white p-3 text-gray-600 shadow-sm transition hover:-translate-y-1 hover:text-black"
              >
                {/* <Twitter size={18} /> */}
              </Link>

              <Link
                href="#"
                className="rounded-xl border border-gray-200 bg-white p-3 text-gray-600 shadow-sm transition hover:-translate-y-1 hover:text-black"
              >
                {/* <Linkedin size={18} /> */}
              </Link>

              <Link
                href="#"
                className="rounded-xl border border-gray-200 bg-white p-3 text-gray-600 shadow-sm transition hover:-translate-y-1 hover:text-black"
              >
                {/* <Github size={18} /> */}
              </Link>
            </div>
          </div>

          {/* SERVICES */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Services</h3>

            <ul className="mt-5 space-y-3 text-sm text-gray-600">
              <li>
                <Link href="#" className="transition hover:text-black">
                  Web Development
                </Link>
              </li>

              <li>
                <Link href="#" className="transition hover:text-black">
                  Mobile App Development
                </Link>
              </li>

              <li>
                <Link href="#" className="transition hover:text-black">
                  UI/UX Designing
                </Link>
              </li>

              <li>
                <Link href="#" className="transition hover:text-black">
                  AI Automation
                </Link>
              </li>

              <li>
                <Link href="#" className="transition hover:text-black">
                  3D Interior Visualization
                </Link>
              </li>
            </ul>
          </div>

          {/* QUICK LINKS */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Quick Links</h3>

            <ul className="mt-5 space-y-3 text-sm text-gray-600">
              <li>
                <Link href="/" className="transition hover:text-black">
                  Home
                </Link>
              </li>

              <li>
                <Link href="/about" className="transition hover:text-black">
                  About Us
                </Link>
              </li>

              <li>
                <Link href="/services" className="transition hover:text-black">
                  Services
                </Link>
              </li>

              <li>
                <Link href="/works" className="transition hover:text-black">
                  Our Works
                </Link>
              </li>

              <li>
                <Link href="/contact" className="transition hover:text-black">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* CONTACT */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Contact</h3>

            <div className="mt-5 space-y-4 text-sm text-gray-600">
              <div className="flex items-start space-x-3">
                <MapPin size={18} className="mt-0.5 text-gray-500" />

                <p>Kolkata, West Bengal, India</p>
              </div>

              <div className="flex items-center space-x-3">
                <Phone size={18} className="text-gray-500" />

                <p>+91 98765 43210</p>
              </div>

              <div className="flex items-center space-x-3">
                <Mail size={18} className="text-gray-500" />

                <p>hello@cygnitestudios.com</p>
              </div>
            </div>
          </div>
        </div>

        {/* BOTTOM */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-gray-200 pt-6 text-sm text-gray-500 md:flex-row">
          <p>
            © {new Date().getFullYear()} Cygnite Studios. All rights reserved.
          </p>

          <div className="flex items-center space-x-6">
            <Link href="#" className="transition hover:text-black">
              Privacy Policy
            </Link>

            <Link href="#" className="transition hover:text-black">
              Terms & Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
