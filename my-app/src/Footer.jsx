import React from "react";
import { FaInstagram, FaTiktok, FaPinterest, FaFacebookF, FaYoutube } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-[#f9f8f6] text-gray-800">
      {/* Top Features */}
      <div className="border-b border-gray-300 py-8 grid grid-cols-1 md:grid-cols-4 text-center gap-6">
        <div>
          <h3 className="font-medium">Free shipping</h3>
          <p className="text-sm text-gray-600">Oh, and we updated our return policy</p>
        </div>
        <div>
          <h3 className="font-medium">Ref stores</h3>
          <p className="text-sm text-gray-600">We’re all over the place</p>
        </div>
        <div>
          <h3 className="font-medium">Committed to climate action</h3>
          <p className="text-sm text-gray-600">And we have big plans</p>
        </div>
        <div>
          <h3 className="font-medium">Customer love</h3>
          <p className="text-sm text-gray-600">We got you via email or text</p>
        </div>
      </div>

      {/* Middle Section */}
      <div className="flex justify-between w-full mx-auto px-6 py-12 bg-white">
        <div className="px-4 py-12 grid grid-cols-2 md:grid-cols-4 gap-4">
        <div >
          <ul className="space-y-2">
            <li>About Ref</li>
            <li>Stores</li>
            <li>Careers</li>
            <li>Affiliates</li>
          </ul>
        </div>
        <div>
          <ul className="space-y-2">
            <li>FAQ</li>
            <li>Contact</li>
            <li>Size guide</li>
            <li>E-gift cards</li>
          </ul>
        </div>
        <div>
          <ul className="space-y-2">
            <li>Sign in</li>
            <li>Returns & exchanges</li>
            <li>Order lookup</li>
            <li>Nigeria ▼</li>
          </ul>
        </div>
       </div>
        {/* Email Sign-up */}
        <div className="w-[400px]">
          <h3 className="text-sm font-medium mb-2">We make great emails</h3>
          <div className="flex border border-gray-500">
            <input
              type="email"
              placeholder="Give us your email"
              className="flex-grow p-2 text-sm outline-none bg-transparent"
            />
            <button className="bg-black text-white px-4 text-sm hover:bg-gray-800 transition">
              Sign up
            </button>
          </div>

          {/* Social icons */}
          <div className="flex space-x-4 mt-4 text-gray-700 text-xl">
            <FaInstagram />
            <FaTiktok />
            <FaPinterest />
            <FaFacebookF />
            <FaYoutube />
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="border-t border-gray-300 text-sm text-gray-600 py-4 text- space-x-3 pl-[30px] h-[17vh]  ">
        <span>Do not sell or share my info</span>
        <span>Terms</span>
        <span>Privacy</span>
        <span>California Privacy Notice</span>
        <span>Sitemap</span>
        <span>Accessibility</span>
        <span>CA Supply Chain</span>
        <div className="mt-4">© 2025 Reformation</div>
      </div>
    </footer>
  );
};

export default Footer;
