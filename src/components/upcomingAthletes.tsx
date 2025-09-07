import { ArrowRight, User, Trophy, Target } from 'lucide-react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface UpcomingAthletesSectionProps {
  onNavigateToAthletes: () => void;
}

export function UpcomingAthletesSection({ onNavigateToAthletes }: UpcomingAthletesSectionProps) {
  const spotlightSports = [
    {
      sport: 'Cricket',
      icon: '🏏'
    },
    {
      sport: 'Athletics',
      icon: '🏃‍♀️'
    },
    {
      sport: 'Badminton',
      icon: '🏸'
    }
  ];

  return (
    <section id="upcoming-athletes" className="py-20 bg-gradient-to-br from-orange-50 to-orange-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-2">
        <div className="text-center mb-16">
          <h2 style={{fontSize:'30px' , fontWeight:'700', color:'black'}}>Athletes</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div>
      <h3 className="text-xl font-semibold text-black mb-4">
        Sports We're Focusing On
      </h3>
      <div className="space-y-3">
        {spotlightSports.map((sport, index) => (
          <div
            key={index}
            className="flex items-center space-x-4 p-3 rounded-lg hover:bg-gray-50 transition"
          >
            <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center shadow-sm">
              <span className="text-2xl">{sport.icon}</span>
            </div>
            <h4 className="text-md font-medium text-gray-900">
              {sport.sport}
            </h4>
          </div>
        ))}
      </div>
      <Button
        onClick={onNavigateToAthletes}
        className="mt-8 bg-orange-500 hover:bg-orange-600 text-white flex items-center gap-2"
      >
        View All Categories
        <ArrowRight className="w-4 h-4" />
      </Button>
    </div>
          
          <div className="relative">
            <div className="aspect-[4/3] rounded-xl overflow-hidden shadow-lg">
              <ImageWithFallback
                src="https://www.shutterstock.com/image-vector/athletes-different-summer-disciplines-color-600nw-2424616089.jpg"
                alt="Athletes training"
                className="w-full h-full object-cover"
              />
            </div>

            
          </div>
        </div>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button 
            onClick={onNavigateToAthletes}
            size="lg" 
            className="bg-orange-500 hover:bg-orange-600 text-white border-0 px-8 py-4 h-auto transition-all duration-300 shadow-lg hover:shadow-xl"
            style={{ fontSize: '16px', fontWeight: '600' }}
          >
            Explore
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </div>
    </section>
  );
}