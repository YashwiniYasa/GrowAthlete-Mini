import { ImageWithFallback } from './figma/ImageWithFallback';

export function TestimonialsSection() {
  

  return (
    <section id="testimonials" className="py-20 bg-gradient-to-br from-white-50 to-white-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* <div className="text-center mb-16">
          <h2 style={{ fontSize: '36px', fontWeight: '700' }} className="mb-4 text-gray-900">
            Our Vision & Mission
          </h2>
          <p style={{ fontSize: '18px', fontWeight: '400' }} className="text-gray-600 max-w-2xl mx-auto">
            The vision and goals driving us to build GrowAthlete for India's sporting future
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {visionQuotes.map((quote, index) => (
            <div 
              key={index}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              <div className="flex items-center mb-6">
                <div className="w-16 h-16 rounded-full overflow-hidden mr-4">
                  <ImageWithFallback
                    src={quote.image}
                    alt={quote.author}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <h4 style={{ fontSize: '16px', fontWeight: '600' }} className="text-gray-900">
                    {quote.author}
                  </h4>
                  <p style={{ fontSize: '14px', fontWeight: '400' }} className="text-orange-600">
                    {quote.role}
                  </p>
                </div>
              </div>
              
              <blockquote className="relative">
                <div className="text-orange-500 text-4xl absolute -top-2 -left-1">"</div>
                <p style={{ fontSize: '16px', fontWeight: '400', lineHeight: '1.6' }} className="text-gray-700 italic pl-6">
                  {quote.quote}
                </p>
              </blockquote>
            </div>
          ))}
        </div> */}
        <div className="mt-10 mb-12 text-center">
          <div className="max-w-4xl mx-auto bg-gradient-to-br from-orange-50 to-orange-100 rounded-2xl p-12 shadow-xl">
            <div className="text-orange-500 text-6xl mb-4">"</div>
            <blockquote
              style={{ fontSize: '24px', fontWeight: '600' }}
              className="text-gray-700 italic mb-8"
            >
              India has the talent. We have the vision. Together, we will build the path to sporting glory 
              that our nation deserves.
            </blockquote>
            <div className="flex items-center justify-center">
              <div className="text-center">
                <p style={{ fontSize: '16px', fontWeight: '600' }} className="text-gray-900">
                  GrowAthlete Founding Team
                </p>
                <p style={{ fontSize: '14px', fontWeight: '400' }} className="text-orange-600">
                  Building India's Sports Future
                </p>
              </div>
            </div>
          </div>
        </div>


      </div>
    </section>
  );
}