import React from "react";

const AboutUs = () => {
  const teamMembers = [
    {
      name: "Payal Karwal",
      role: "Founder & Director",
      image: "/team1.jpg", // Place this image inside your /public folder
    },
    {
      name: "Ravi Mehta",
      role: "Project Coordinator",
      image: "/team2.jpg",
    },
    {
      name: "Sana Roy",
      role: "Volunteer Manager",
      image: "/team3.jpg",
    },
  ];

  const achievements = [
    "Successfully organized 50+ health camps",
    "Reached over 10,000 underprivileged children",
    "Partnered with 25+ NGOs and institutions",
  ];

  return (
    <div className="bg-gray-50">

      {/* Poster Section */}
      <section className="relative">
        <img
          src="/poster.jpg"
          alt="About Us"
          className="w-full h-[400px] object-cover"
        />
        <div className="absolute inset-0 bg-black bg-opacity-50 flex flex-col justify-center items-start px-10">
          <h1 className="text-white text-4xl font-bold mb-2">About Us</h1>
          <p className="text-white text-lg">Making a Difference Together</p>
        </div>
      </section>

      {/* Mission / Vision / Values */}
      <section className="bg-white py-16 px-6">
        <div className="max-w-4xl mx-auto grid md:grid-cols-3 gap-8 text-center">
          <div>
            <h3 className="text-xl font-semibold mb-2">Our Mission</h3>
            <p className="text-gray-600">
              To bring hope and change to lives through compassionate action and service.
            </p>
          </div>
          <div>
            <h3 className="text-xl font-semibold mb-2">Our Vision</h3>
            <p className="text-gray-600">
              A world where every individual gets a fair chance at life and dignity.
            </p>
          </div>
          <div>
            <h3 className="text-xl font-semibold mb-2">Our Values</h3>
            <p className="text-gray-600">
              Empathy, Integrity, Transparency, and Commitment to Impact.
            </p>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="bg-gray-100 py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-10">Meet Our Team</h2>
          <div className="grid md:grid-cols-3 gap-8 text-center">
            {teamMembers.map((member, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-md">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-32 h-32 mx-auto rounded-full object-cover mb-4"
                />
                <h4 className="text-xl font-semibold">{member.name}</h4>
                <p className="text-gray-500">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section className="bg-white py-16 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">Our Achievements</h2>
          <ul className="space-y-4">
            {achievements.map((item, index) => (
              <li key={index} className="text-gray-700 text-lg">
                ✅ {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

    </div>
  );
};

export default AboutUs;