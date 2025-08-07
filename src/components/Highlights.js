import React from 'react';
import { FaHandHoldingHeart, FaPiggyBank, FaUserTie } from 'react-icons/fa';

const Highlights = () => {
  const cards = [
    {
      icon: <FaHandHoldingHeart size={60} />,
      title: 'Make a Donation',
      description: 'Your generous contribution helps us provide food, education, and healthcare to those in need.',
      link: '#donate',
    },
    {
      icon: <FaPiggyBank size={60} />,
      title: 'Fundraising',
      description: 'Join our fundraising campaigns and events to raise awareness and resources for our causes.',
      link: '#fundraising',
    },
    {
      icon: <FaUserTie size={60} />,
      title: 'Become a Volunteer',
      description: 'Be a changemaker by volunteering your time and skills to uplift underprivileged communities.',
      link: '#volunteer',
    },
  ];

  return (
    <div className="py-16 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          {cards.map((card, index) => (
            <div
              key={index}
              className="p-6 border rounded-xl shadow-sm hover:shadow-md transition duration-300 bg-gray-50"
            >
              <div className="text-yellow-400 mb-4 flex justify-center">{card.icon}</div>
              <h3 className="text-xl font-semibold mb-2 text-gray-800">{card.title}</h3>
              <p className="text-gray-600 mb-4">{card.description}</p>
              <a href={card.link} className="text-sm font-semibold text-blue-600 hover:underline">
                Learn More →
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Highlights;