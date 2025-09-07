import { useState } from 'react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Button } from './ui/button';

export function AthleteSpotlight() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const athletes = [
    {
      name: 'Priya Sharma',
      sport: 'Track & Field',
      age: 19,
      location: 'Mumbai, Maharashtra',
      story: 'The kind of rising sprint talent with incredible potential that we want to help discover and support through our platform.',
      image: 'https://images.unsplash.com/photo-1728060560980-e39712526b7a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmZW1hbGUlMjBhdGhsZXRlJTIwcnVubmluZyUyMHRyYWNrfGVufDF8fHx8MTc1NzAwOTk0OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      achievements: ['State Champion 2024', 'Junior National Record Holder']
    },
    {
      name: 'Arjun Patel',
      sport: 'Cricket',
      age: 17,
      location: 'Ahmedabad, Gujarat',
      story: 'Young cricket talent with exceptional potential that deserves better visibility and support opportunities.',
      image: 'https://images.unsplash.com/photo-1666988870802-0b64ac8e6674?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3VuZyUyMGNyaWNrZXQlMjBwbGF5ZXIlMjBpbmRpYXxlbnwxfHx8fDE3NTcwMDk5NDh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      achievements: ['U-19 Captain', 'Highest Run Scorer 2024']
    },
    {
      name: 'Vikram Singh',
      sport: 'Boxing',
      age: 21,
      location: 'Delhi',
      story: 'The type of determined athlete facing financial struggles that GrowAthlete aims to connect with sponsors and opportunities.',
      image: 'https://images.unsplash.com/photo-1727528882203-27d1fb281807?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxib3hpbmclMjBhdGhsZXRlJTIwdHJhaW5pbmd8ZW58MXx8fHwxNzU3MDA5OTQ4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      achievements: ['National Silver Medalist', 'Commonwealth Games Qualifier']
    }
  ];

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % athletes.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + athletes.length) % athletes.length);
  };

  return (
    <section id="athletes" className="py-20 bg-gradient-to-br from-gray-900 to-gray-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 style={{ fontSize: '36px', fontWeight: '700' }} className="mb-4">
            Future Athletes We're Building For
          </h2>
          <p style={{ fontSize: '18px', fontWeight: '400' }} className="text-gray-300 max-w-2xl mx-auto">
            These are the types of talented athletes we're building GrowAthlete to discover and support
          </p>
        </div>

        <div className="relative">
          <div className="overflow-hidden rounded-2xl">
            <div 
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {athletes.map((athlete, index) => (
                <div key={index} className="w-full flex-shrink-0">
                  <div className="grid lg:grid-cols-2 gap-8 items-center bg-white/10 backdrop-blur-sm rounded-2xl p-8">
                    <div className="relative h-96 rounded-xl overflow-hidden">
                      <ImageWithFallback
                        src={athlete.image}
                        alt={athlete.name}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute top-4 left-4 bg-orange-500 text-white px-3 py-1 rounded-full">
                        <span style={{ fontSize: '12px', fontWeight: '600' }}>{athlete.sport}</span>
                      </div>
                    </div>
                    <div>
                      <h3 style={{ fontSize: '28px', fontWeight: '700' }} className="mb-2">
                        {athlete.name}
                      </h3>
                      <p style={{ fontSize: '16px', fontWeight: '500' }} className="text-orange-400 mb-4">
                        Age {athlete.age} • {athlete.location}
                      </p>
                      <p style={{ fontSize: '16px', fontWeight: '400', lineHeight: '1.6' }} className="text-gray-300 mb-6">
                        {athlete.story}
                      </p>
                      <div className="space-y-2 mb-6">
                        <h4 style={{ fontSize: '16px', fontWeight: '600' }} className="text-white">
                          Key Achievements:
                        </h4>
                        <ul className="space-y-1">
                          {athlete.achievements.map((achievement, idx) => (
                            <li key={idx} style={{ fontSize: '14px', fontWeight: '400' }} className="text-gray-300 flex items-center">
                              <span className="text-green-400 mr-2">✓</span>
                              {achievement}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="flex justify-center items-center mt-8 space-x-4">
            <button
              onClick={prevSlide}
              className="w-12 h-12 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-colors"
            >
              <span style={{ fontSize: '18px', fontWeight: '600' }}>‹</span>
            </button>
            
            <div className="flex space-x-2">
              {athletes.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-3 h-3 rounded-full transition-colors ${
                    index === currentIndex ? 'bg-orange-500' : 'bg-white/30'
                  }`}
                />
              ))}
            </div>
            
            <button
              onClick={nextSlide}
              className="w-12 h-12 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-colors"
            >
              <span style={{ fontSize: '18px', fontWeight: '600' }}>›</span>
            </button>
          </div>

          <div className="text-center mt-8">
            <Button 
              variant="outline" 
              className="border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-white"
            >
              Join as Our First Athletes →
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}