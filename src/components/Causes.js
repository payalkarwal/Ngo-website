import React from 'react';
import cause1 from '../assets/cause1.jpeg';
import cause2 from '../assets/cause2.jpeg';
import cause3 from '../assets/cause3.jpeg';
import poster from '../assets/causes.jpeg'; // ✅ Your new poster image

const Causes = () => {
  const causesData = [
    {
      img: cause1,
      amount: '$2500',
      title: 'First charity activity of this summer.',
      quote: 'Help today because tomorrow you may be the one who needs more helping!',
      goal: '$45000',
      raised: '$5000',
    },
    {
      img: cause2,
      amount: '$3200',
      title: 'Bringing education to rural children.',
      quote: 'Education is the most powerful weapon you can use to change the world.',
      goal: '$60000',
      raised: '$10000',
    },
    {
      img: cause3,
      amount: '$1500',
      title: 'Feeding the hungry across the city.',
      quote: 'A small act of kindness is never wasted.',
      goal: '$30000',
      raised: '$7000',
    },
  ];

  return (
    <div className="px-4 pt-2 pb-12 bg-gray-50 min-h-screen">
      {/* Poster Section using local image */}
      {/* Poster Section using local image */}
<div
  className="relative bg-cover bg-center h-[500px] w-full rounded-lg shadow-lg flex items-center justify-center text-center mt-0"
  style={{ backgroundImage: `url(${poster})` }}
>
  <div className="bg-black bg-opacity-50 p-8 rounded-lg text-white max-w-3xl">
    <h1 className="text-5xl font-bold mb-4">Recent Causes</h1>
    <p className="text-xl italic">
      Help today because tomorrow you may be the one who needs help.
    </p>
  </div>
</div>

      {/* Causes Cards */}
      <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-10">
        {causesData.map((cause, index) => (
          <div key={index} className="bg-white rounded-lg shadow-md overflow-hidden">
            <img src={cause.img} alt={`Cause ${index + 1}`} className="w-full h-52 object-cover" />

            <div className="p-6">
              <div className="flex justify-between items-center mb-2">
                <button className="bg-pink-600 hover:bg-pink-700 text-white px-4 py-2 rounded-full text-sm">
                  Donate Now
                </button>
                <span className="text-pink-600 font-bold text-lg">{cause.amount}</span>
              </div>

              <h2 className="text-xl font-semibold mb-2">{cause.title}</h2>
              <p className="text-gray-600 italic mb-4">{cause.quote}</p>

              <div className="text-sm text-gray-700 mb-2">
                <strong>Goal:</strong> {cause.goal}
              </div>
              <div className="text-sm text-gray-700 mb-4">
                <strong>Raised:</strong> {cause.raised}
              </div>

              <a href="#" className="text-pink-600 hover:underline font-semibold text-sm">
                Read More
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Causes;