// Footer.jsx
import React from "react";
import { Facebook, Linkedin, Instagram } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#0f1724] text-gray-300">
      {/* Main footer columns */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Menu */}
          <div>
            <h4 className="text-lg font-semibold text-gray-100 mb-6">Menu</h4>
            <ul className="space-y-3 text-sm">
              <li><a className="hover:text-white transition" href="#home">Home</a></li>
              <li><a className="hover:text-white transition" href="#about">About</a></li>
              <li><a className="hover:text-white transition" href="#testimonials">Clients Testimonials</a></li>
              <li><a className="hover:text-white transition" href="#stacks">Technology Stacks</a></li>
              <li><a className="hover:text-white transition" href="#blog">Xogrammer Blog</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold text-gray-100 mb-6">Services</h4>
            <ul className="space-y-3 text-sm">
              <li>Custom Software</li>
              <li>Mobile Applications</li>
              <li>Websites</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-semibold text-gray-100 mb-6">Contact</h4>

            <p className="text-sm text-gray-300 mb-3">
              Email: <a href="mailto:okidijimmie@gmail.com" className="text-white hover:underline">okidijimmie@gmail.com</a>
            </p>

            <p className="text-sm text-gray-300 mb-6">
              Tel: <a href="tel:+25788926713" className="text-white hover:underline">0788 9267 13</a>
            </p>

            <div className="flex items-center space-x-3 mt-2">
              <a href="#" aria-label="Facebook" className="bg-[#122233] p-2 rounded-md hover:bg-[#203243] transition">
                <Facebook className="w-5 h-5 text-[#55c16a]" />
              </a>
              <a href="#" aria-label="LinkedIn" className="bg-[#122233] p-2 rounded-md hover:bg-[#203243] transition">
                <Linkedin className="w-5 h-5 text-[#55c16a]" />
              </a>
              <a href="#" aria-label="Instagram" className="bg-[#122233] p-2 rounded-md hover:bg-[#203243] transition">
                <Instagram className="w-5 h-5 text-[#55c16a]" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright bar */}
      <div className="bg-[#02121b]">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 py-5 flex flex-col md:flex-row items-center justify-between text-sm text-gray-400">
          <div>Copyright © {new Date().getFullYear()} Xogrammer</div>
          <div className="mt-3 md:mt-0">Made with care • All rights reserved</div>
        </div>
      </div>
    </footer>
  );
}
