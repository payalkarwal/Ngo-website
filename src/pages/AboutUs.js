import React from 'react';
import poster from '../assets/volunteer-poster.jpeg'; // Replace with your actual poster path
import team1 from '../assets/team1.jpeg';
import team2 from '../assets/team2.jpeg';
import team3 from '../assets/team3.jpeg';

const teamMembers = [
  {
    name: "Payal Karwal",
    role: "Founder & Director",
    image: team1,
  },
  {
    name: "Kevin Roy",
    role: "Coordinator",
    image: team2,
  },
  {
    name: "Georgia Bell",
    role: "Volunteer Manager",
    image: team3,
  },
];

const About = () => {
  return (
    <div className="bg-white text-gray-800">
      {/* Poster Section */}
      <div className="relative h-[520px] w-full">
        <img src={poster} alt="NGO Poster" className="w-full h-full object-cover" />
        <div className="absolute top-1/3 left-10 text-black">
          <h1 className="text-5xl font-bold mb-4">About Us</h1>
          <p className="text-xl font-bold mb-2">Empowering lives through compassion and action.</p>
        </div>
      </div>

      {/* Team Members Section */}
      <section className="bg-pink-50 py-12">
  <div className="max-w-7xl mx-auto px-4 text-center">
    <h2 className="text-4xl font-bold text-pink-600 mb-4">Meet Our Team</h2>
    <p className="text-lg text-pink-700 mb-10">
      Get to know the passionate individuals behind our mission.
    </p>

    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
      {teamMembers.map((member, index) => (
        <div
          key={index}
          className="bg-white border-2 border-pink-200 rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow duration-300"
        >
          <img
            src={member.image}
            alt={member.name}
            className="w-48 h-48 mx-auto mb-4 object-cover rounded-md" // square and larger
          />
          <h3 className="text-2xl font-semibold text-pink-700">{member.name}</h3>
          <p className="text-md text-pink-500">{member.role}</p>
        </div>
      ))}
    </div>
  </div>
</section>

      {/* Achievements Section */}
<section className="py-16 px-6 bg-pink-50">
  <div className="max-w-5xl mx-auto text-center">
    <h2 className="text-4xl font-bold text-pink-600 mb-6">Our Achievements</h2>
    <p className="text-lg text-pink-700 mb-12">
      Celebrating the milestones we’ve achieved together.
    </p>

    <div className="grid sm:grid-cols-1 md:grid-cols-2 gap-8 text-left">
      <div className="flex items-start space-x-4">
        <span className="text-pink-600 text-3xl">🎓</span>
        <p className="text-lg text-gray-700">
          Reached over <strong>10,000</strong> underprivileged children with food and education.
        </p>
      </div>
      <div className="flex items-start space-x-4">
        <span className="text-pink-600 text-3xl">🏥</span>
        <p className="text-lg text-gray-700">
          Organized <strong>150+</strong> health check-up camps across rural areas.
        </p>
      </div>
      <div className="flex items-start space-x-4">
        <span className="text-pink-600 text-3xl">🚰</span>
        <p className="text-lg text-gray-700">
          Built clean water facilities in <strong>35+</strong> villages.
        </p>
      </div>
    </div>
  </div>
</section>

      {/* Final Black Quote Section */}
      <div className="bg-black text-white text-center py-12 px-4">
        <h3 className="text-xl font-semibold mb-2">
          “The secret to happiness lies in helping others.”
        </h3>
        <p className="text-gray-400">
          Never underestimate the difference YOU can make in the lives of the poor.
        </p>
      </div>
    </div>
  );
};

export default About;