import Link from "next/link";
import React from "react";
import { FaFacebook, FaLinkedin, FaTwitter, FaInstagram } from "react-icons/fa";
import { FaMapMarkerAlt, FaEnvelope, FaPhone } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gray-50 rounded-2xl w-11/12 mx-auto px-6 my-8  border-t border-gray-200">
      <div className="max-w-7xl mx-auto py-12 grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-2">
        {/* Logo & Social */}
        <div className="md:col-span-3 lg:col-span-1  md:mb-8">
          <h2 className="text-xl font-bold mb-4">Business Logo</h2>
          <div className="flex space-x-4 text-gray-600 text-2xl mb-6 md:mb-0">
            <Link href="/">
              <FaFacebook className="hover:text-blue-600 cursor-pointer" />
            </Link>
            <Link href="/">
              <FaLinkedin className="hover:text-blue-600 cursor-pointer" />
            </Link>
            <Link href="/">
              <FaTwitter className="hover:text-blue-600 cursor-pointer" />
            </Link>
            <Link href="/">
              <FaInstagram className="hover:text-blue-600 cursor-pointer" />
            </Link>
          </div>
        </div>

        {/* Our Services */}
        <div>
          <h3 className="font-semibold   mb-4 md:mb-8">Our Services</h3>
          <ul className="space-y-2 text-gray-600">
            <li>
              <Link href="/">Plumbing</Link>
            </li>
            <li>
              <Link href="/">Drainage</Link>
            </li>
            <li>
              <Link href="/">Bathrooms</Link>
            </li>
            <li>
              <Link href="/">Commercial</Link>
            </li>
          </ul>
        </div>

        {/* Useful Links */}
        <div>
          <h3 className="font-semibold mb-4 md:mb-8">Useful Links</h3>
          <div className="flex gap-8 text-gray-600 ">
            <ul className="space-y-1.5 ">
              <li>
                <Link href="/">Contact Us</Link>
              </li>
              <li>
                <Link href="/">Updates</Link>
              </li>
              <li>
                <Link href="/">About Us</Link>
              </li>
              <li>
                <Link href="/">Rates</Link>
              </li>
            </ul>
            <ul className="space-y-1.5  ">
              <li>
                <Link href="/">Customer Services</Link>
              </li>
              <li>
                <Link href="/">Locations</Link>
              </li>
              <li>
                <Link href="/">Sitemap</Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Contact Info */}
        <div className=" md:mb-8 md:col-span-3 lg:col-span-2 lg:pl-7 ">
          <h3 className="font-semibold mb-4">Contact Info</h3>
          <ul className="space-y-3 text-gray-600">
            <li className="flex items-start gap-2">
              <FaMapMarkerAlt className="mt-1" />
              <span>1 Sail Street, London, SE11 6NQ </span>
            </li>
            <li className="flex items-center gap-2">
              <FaEnvelope />
              <span>enquiries@PlumbingPros.com</span>
            </li>
            <li className="flex items-center gap-2">
              <FaPhone />
              <span>020 4527 6474</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-200 text-sm text-gray-500 flex flex-col md:flex-row justify-between items-center px-6 py-4">
        <p>© Plumbing Pros. All Rights Reserved</p>
        <p>Website by IH Adventure And Creative</p>
      </div>
    </footer>
  );
};

export default Footer;
