import React from "react";
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaLinkedinIn,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="w-full  px-0   ">
      {/* Background wrapper for edge-to-edge gray */}
      <div className="bg-gray-800 text-gray-300 text-sm w-full px-0">
        <div className="max-w-7xl mx-auto px-4  py-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {/* About */}
          <div>
            <h4 className="text-white font-semibold mb-3">About Astrotalk</h4>
            <p>
              Astrotalk is the best astrology website for online predictions.
              Talk to astrologer on call and get answers to all your queries by
              asking astrologers. Get best future predictions from best
              astrologers from India.
            </p>
          </div>

          {/* Horoscopes */}
          <div>
            <h4 className="text-white font-semibold mb-3">Horoscopes</h4>
            <ul className="space-y-1">
              <li>Today’s Horoscope</li>
              <li>Tomorrow’s Horoscope</li>
              <li>Monthly Horoscope</li>
              <li>Yearly Horoscope</li>
              <li>Muhurat 2025</li>
              <li>Marriage Muhurat 2025</li>
              <li>Griha Pravesh Muhurat 2025</li>
            </ul>
          </div>

          {/* Important Links */}
          <div>
            <h4 className="text-white font-semibold mb-3">Important Links</h4>
            <ul className="space-y-1">
              <li>Astromall</li>
              <li>Astrologer Login</li>
              <li>Astrologer Registration</li>
              <li>Free Kundli</li>
              <li>Talk to Astrologer</li>
              <li>Chat with Astrologer</li>
              <li>Kundli Matching</li>
            </ul>
          </div>

          {/* Corporate Info */}
          <div>
            <h4 className="text-white font-semibold mb-3">Corporate Info</h4>
            <ul className="space-y-1">
              <li>Refund & Cancellation Policy</li>
              <li>Terms & Conditions</li>
              <li>Privacy Policy</li>
              <li>Disclaimer</li>
              <li>Blog</li>
              <li>Contact us</li>
            </ul>

            {/* Social Icons */}
            <div className="mt-4">
              <p className="mb-2">Follow us:</p>
              <div className="flex space-x-4 text-white">
                <FaFacebookF />
                <FaInstagram />
                <FaTwitter />
                <FaLinkedinIn />
              </div>
            </div>

            {/* App Badges */}
            <div className="mt-4 flex space-x-4">
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
                alt="Google Play"
                className="h-10"
              />
              <img
                src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg"
                alt="App Store"
                className="h-10"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Black Bottom Bar - Full Width */}
      <div className="bg-black text-center py-3 text-xs text-gray-400 w-full">
        Copyright © {new Date().getFullYear()} Astrotalk.
        Powered by{" "}
        <span className="text-white font-medium">
        XYZ Solutions Private Limited
        </span>. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
