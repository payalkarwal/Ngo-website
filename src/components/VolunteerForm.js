import React from 'react';

const VolunteerForm = () => {
return (
<section className="w-full bg-red-100 py-16">
<div className="max-w-4xl mx-auto px-4">
<div className="bg-white p-8 rounded-xl shadow-lg">
<div className="text-center mb-8">
<h2 className="text-3xl font-bold text-red-800">Volunteer Signup Form</h2>
<p className="text-black-600 mt-2">
"Help today because tomorrow you may be the one who needs more helping!"
</p>
</div>

<form className="grid grid-cols-1 md:grid-cols-2 gap-6">  
        <input type="text" placeholder="Name" className="border rounded p-2 w-full" />  
        <input type="email" placeholder="Email" className="border rounded p-2 w-full" />  
        <input type="tel" placeholder="Phone" className="border rounded p-2 w-full" />  
        <input type="text" placeholder="City" className="border rounded p-2 w-full" />  
        <textarea  
          placeholder="How has poverty and social issues affected you or your community?"  
          className="md:col-span-2 border rounded p-2 w-full"  
        />  
        <textarea  
          placeholder="What do you feel about us?"  
          className="md:col-span-2 border rounded p-2 w-full"  
        />  

        <div className="md:col-span-2">  
          <label className="block font-semibold mb-2">What days are you available?</label>  
          <div className="flex flex-wrap gap-4">  
            {["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"].map(day => (  
              <label key={day} className="flex items-center space-x-2">  
                <input type="checkbox" className="form-checkbox" />  
                <span>{day}</span>  
              </label>  
            ))}  
          </div>  
        </div>  

        <button  
          type="submit"  
          className="md:col-span-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded transition duration-300"  
        >  
          Submit  
        </button>  
      </form>  
    </div>  
  </div>  
</section>

);
};

export default VolunteerForm;