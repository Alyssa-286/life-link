import React from 'react';
import { Star } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      name: 'Rajesh Kumar',
      role: 'Regular Donor',
      content: 'I have been donating blood regularly for 5 years. The process is safe, quick, and I feel amazing knowing I\'m saving lives.',
      rating: 5
    },
      {
      name: 'Priya Sharma',
      role: 'Patient\'s Family',
      content: 'When my mother needed urgent blood transfusion, Blood-Donation connected us with a donor within 2 hours. Absolutely amazing service!',
      rating: 5
    },
    {
      name: 'Dr. Amit Patel',
      role: 'Blood Bank Director',
      content: 'Blood-Donation has been instrumental in keeping our blood bank stocks adequate. Their donor network is reliable and professional.',
      rating: 5
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-slate-800 to-slate-900 border-t border-slate-700">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 drop-shadow-lg">
            What People Say
          </h2>
          <p className="text-lg text-white/80 drop-shadow-md">
            Real stories from donors, patients, and partners
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-slate-700 to-slate-800 rounded-2xl p-8 border border-slate-600 hover:border-red-500 transition-all duration-300 hover:shadow-xl hover:shadow-red-500/20"
            >
              <div className="flex mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-5 h-5 text-yellow-400 fill-yellow-400"
                  />
                ))}
              </div>

              <p className="text-white/90 mb-6 leading-relaxed text-lg drop-shadow-md">
                "{testimonial.content}"
              </p>

              <div>
                <p className="font-bold text-white drop-shadow-lg">
                  {testimonial.name}
                </p>
                <p className="text-red-400 text-sm font-medium drop-shadow-md">
                  {testimonial.role}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
