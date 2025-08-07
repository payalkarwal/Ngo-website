import React from 'react';
import Poster from '../assets/poster.jpeg';
import Highlights from '../components/Highlights';
import cause1 from '../assets/cause1.jpeg';
import cause2 from '../assets/cause2.jpeg';
import cause3 from '../assets/cause3.jpeg';
import VolunteerForm from '../components/VolunteerForm';
import team1 from '../assets/team1.jpeg';
import team2 from '../assets/team2.jpeg';
import team3 from '../assets/team3.jpeg'; // Add correct image imports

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
const Home = () => {
  return (
    <div>
      {/* Poster Section */}
      <div className="relative">
        <img
          src={Poster}
          alt="Poster"
          className="w-full h-[90vh] object-cover"
        />
        <div className="absolute inset-0 flex items-center justify-start px-6 sm:px-12">
          <div className="text-white max-w-xl">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
              Better Life for People
            </h1>
            <p className="text-lg sm:text-xl mb-6">
              Help us make a change — support a cause, fund a future, and spread hope.
            </p>
            <button className="bg-white text-black font-semibold px-6 py-3 rounded-full shadow-md hover:bg-gray-200 transition duration-300">
              Join With Us
            </button>
          </div>
        </div>
      </div>

      {/* Highlights Section */}
      <Highlights />

      {/* Meet Our Team */}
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
                  className="w-48 h-48 mx-auto mb-4 object-cover rounded-md"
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

      {/* Recent Causes Section */}
      <div className="px-4 py-12 bg-gray-100">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold">Recent Causes</h2>
          <p className="text-lg italic mt-2">
            Help today because tomorrow you may be the one who needs help.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Cause Card 1 */}
          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <img src={cause1} alt="Cause 1" className="rounded-md mb-4 mx-auto h-52 w-full object-cover" />
            <h2 className="text-xl font-bold mb-2">First charity activity of this summer</h2>
            <p className="text-gray-600 mb-4">
              Help today because tomorrow you may be the one who needs more helping!
            </p>
            <div className="text-sm text-gray-700 mb-2">Goal: $45,000</div>
            <div className="text-sm text-gray-700 mb-4">Raised: $5,000</div>
            <button className="bg-orange-500 text-white px-4 py-2 rounded hover:bg-orange-600 transition">
              Donate Now +
            </button>
          </div>

          {/* Cause Card 2 */}
          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <img src={cause2} alt="Cause 2" className="rounded-md mb-4 mx-auto h-52 w-full object-cover" />
            <h2 className="text-xl font-bold mb-2">Medical support for remote villages</h2>
            <p className="text-gray-600 mb-4">
              Bringing basic healthcare to those without access in rural regions.
            </p>
            <div className="text-sm text-gray-700 mb-2">Goal: $25,000</div>
            <div className="text-sm text-gray-700 mb-4">Raised: $9,000</div>
            <button className="bg-orange-500 text-white px-4 py-2 rounded hover:bg-orange-600 transition">
              Donate Now +
            </button>
          </div>

          {/* Cause Card 3 */}
          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <img src={cause3} alt="Cause 3" className="rounded-md mb-4 mx-auto h-52 w-full object-cover" />
            <h2 className="text-xl font-bold mb-2">Zero Hunger Campaign</h2>
            <p className="text-gray-600 mb-4">
              Donate meals and essentials to undernourished families and children.
            </p>
            <div className="text-sm text-gray-700 mb-2">Goal: $30,000</div>
            <div className="text-sm text-gray-700 mb-4">Raised: $7,500</div>
            <button className="bg-orange-500 text-white px-4 py-2 rounded hover:bg-orange-600 transition">
              Donate Now +
            </button>
          </div>
        </div>

        {/* Volunteer Form Section */}
        <div className="mt-20 max-w-4xl mx-auto bg-white shadow-lg rounded-lg p-8">
          <h2 className="text-2xl font-bold text-center mb-6">Become a Volunteer</h2>
          <VolunteerForm />
        </div>
      </div>
    </div>
  );
};

export default Home;