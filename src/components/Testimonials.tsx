import { Star } from 'lucide-react';

interface Testimonial {
  id: number;
  name: string;
  title: string;
  image: string;
  quote: string;
  rating: number;
}

const testimonials: Testimonial[] = [
  // Add your testimonials here in this format:
  // {
  //   id: 1,
  //   name: 'Client Name',
  //   title: 'Client Title',
  //   image: 'https://images.unsplash.com/...',
  //   quote: 'What they said about you...',
  //   rating: 5,
  // },
];

export default function Testimonials() {
  return (
  <section
      id="testimonials"
      aria-label="Client testimonials"
      className="py-20 px-6 sm:px-8 bg-slate-900 scroll-mt-24"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 px-4 sm:px-0">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">What Clients Say</h2>
          <p className="text-lg text-slate-300 max-w-2xl mx-auto">
            [Add your testimonials section description]
          </p>
        </div>

        {testimonials.length === 0 ? (
          <div className="text-center py-16 px-4">
            <p className="text-slate-400 text-lg mb-4">No testimonials added yet.</p>
            <p className="text-slate-500">Edit <code className="bg-slate-800 px-2 py-1 rounded">src/components/Testimonials.tsx</code> to add client testimonials.</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {testimonials.map((testimonial) => (
              <div
                key={testimonial.id}
                className="bg-slate-800/50 border border-slate-700 rounded-xl p-8 hover:border-blue-500/50 transition-all duration-300"
              >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array(testimonial.rating)
                  .fill(0)
                  .map((_, i) => (
                    <Star
                      key={i}
                      size={20}
                      className="fill-yellow-400 text-yellow-400"
                    />
                  ))}
              </div>

              {/* Quote */}
              <p className="text-slate-300 mb-6 italic">"{testimonial.quote}"</p>

              {/* Author */}
              <div className="flex items-center gap-4 pt-6 border-t border-slate-700">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <p className="font-semibold text-white">{testimonial.name}</p>
                  <p className="text-sm text-slate-400">{testimonial.title}</p>
                </div>
              </div>
            </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
