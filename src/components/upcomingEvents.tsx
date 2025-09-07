import { ArrowRight, Calendar, MapPin, Users, Clock } from 'lucide-react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface UpcomingEventsSectionProps {
  onNavigateToEvents: () => void;
}

export function UpcomingEventsSection({ onNavigateToEvents }: UpcomingEventsSectionProps) {
  const eventCategories = [
    {
      title: 'Talent Identification Camps',
      icon: '🏕️',
      timeline: 'Soon'
    },
    {
      title: 'Skills Development Workshops',
      icon: '🏋️‍♀️',
      timeline: 'Soon'
    },
    {
      title: 'Inter-Academy Competitions',
      icon: '🏆',
      timeline: 'Soon'
    }
  ];

  return (
    <section id="upcoming-events" className="py-20 bg-gradient-to-br from-green-50 to-green-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 style={{fontSize:'30px' , fontWeight:'700', color:'black'}}>Events</h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div className="lg:order-2">
            <h3 className="text-xl font-semibold text-black mb-6">Planned Events</h3>
            <div className="space-y-4">
              {eventCategories.map((event, index) => (
                <Card key={index} className="p-6 hover:shadow-md transition-shadow">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                      <span className="text-2xl">{event.icon}</span>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="text-gray-900 font-medium">{event.title}</h4>
                        <Badge variant="outline" className="text-green-600 border-green-600">
                          {event.timeline}
                        </Badge>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
            <Button 
              onClick={onNavigateToEvents}
              className="mt-8 bg-orange-500 hover:bg-orange-600 text-white"
            >
              View More
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
          
          <div className="lg:order-1 relative">
            <div className="aspect-[4/3] rounded-xl overflow-hidden shadow-lg">
              <ImageWithFallback
                src="https://xnd-prod-static.s3.ap-south-1.amazonaws.com/tnd/digest_media/sports.webp"
                alt="Sports event competition"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button 
            onClick={onNavigateToEvents}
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