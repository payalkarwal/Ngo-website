import React from "react";

const Footer = () => {
  return (
    <footer className="bg-black text-white py-10 px-6 md:px-16">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

        {/* Logo & Description */}
        <div>
          <h2 className="text-2xl font-bold text-yellow-500 mb-2">
            Helping Hands
          </h2>
          <p className="text-gray-400 text-sm leading-relaxed">
            The secret to happiness lies in helping others.
            <br />
            Never underestimate the difference YOU can make in the lives of the poor.
          </p>
          {/* Social Media Icons */}
          <div className="flex gap-4 mt-4 text-yellow-500 text-lg">
            <i className="fab fa-facebook-f hover:text-white cursor-pointer"></i>
            <i className="fab fa-twitter hover:text-white cursor-pointer"></i>
            <i className="fab fa-pinterest hover:text-white cursor-pointer"></i>
            <i className="fab fa-instagram hover:text-white cursor-pointer"></i>
            <i className="fab fa-linkedin-in hover:text-white cursor-pointer"></i>
          </div>
        </div>

        {/* Recent Campaigns */}
        <div>
          <h3 className="text-xl font-bold text-yellow-500 mb-4">
            Recent Campaigns
          </h3>
          <ul className="text-sm text-gray-400 space-y-2">
            <li>Clothes donation drive - 1 Month Ago</li>
            <li>Free food for homeless - 3 Months Ago</li>
            <li>Clean water mission - 6 Months Ago</li>
            <li>Disaster relief support - 1 Year Ago</li>
          </ul>
        </div>

        {/* Location Info */}
        <div>
          <h3 className="text-xl font-bold text-yellow-500 mb-4">
            Helping Hands Location
          </h3>
          <ul className="text-sm text-gray-400 space-y-3">
            <li>
              <i className="fas fa-map-marker-alt text-yellow-500 mr-2"></i>
              123 Hope Street, Sector 10, New Delhi, India
            </li>
            <li>
              <i className="fas fa-phone-alt text-yellow-500 mr-2"></i>
              +91 9876543210
            </li>
            <li>
              <i className="fas fa-globe text-yellow-500 mr-2"></i>
              www.helpinghands.org
            </li>
            <li>
              <i className="fas fa-map-pin text-yellow-500 mr-2"></i>
              New Delhi, India
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="text-center text-gray-500 text-sm mt-10 border-t border-gray-700 pt-4">
        © 2025 Helping Hands. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;