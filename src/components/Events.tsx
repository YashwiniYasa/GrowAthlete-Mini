import { ArrowLeft, Calendar, MapPin, Trophy, Clock, Users } from 'lucide-react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface EventsPageProps {
  onBack: () => void;
}



export function EventsPage({ onBack }: EventsPageProps) {
  const upcomingEventTypes = [
    {
      title: 'Talent Identification Camps',
      description: 'Regional camps to scout emerging talent',
      icon: '🏕️',
      status: 'Soon'
    },
    {
      title: 'Skills Development Workshops',
      description: 'Training sessions with professional coaches',
      icon: '🏋️‍♀️',
      status: 'Soon'
    },
    {
      title: 'Inter-Academy Competitions',
      description: 'Competitive events between partner academies',
      icon: '🏆',
      status: 'Soon'
    },
    {
      title: 'Sports Science Seminars',
      description: 'Educational sessions on nutrition and fitness',
      icon: '🧬',
      status: 'Soon'
    },
    {
      title: 'Mentorship Programs',
      description: 'One-on-one sessions with elite athletes',
      icon: '🤝',
      status: 'Soon'
    },
    {
      title: 'Showcase Events',
      description: 'Platform for athletes to demonstrate skills',
      icon: '⭐',
      status: 'Soon'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <button
              onClick={onBack}
              className="flex items-center space-x-2 text-gray-600 hover:text-orange-500 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>Back</span>
            </button>

            <div className="flex items-center space-x-2">
                {/* Logo */}
                <img 
                    src="/GA copy.jpg" 
                    alt="GA" 
                    className="w-12 h-12 rounded-full shadow-md"
                />
                <span 
                    className="inline-flex items-center text-xl font-medium" 
                    style={{ fontFamily: 'Montserrat, sans-serif', letterSpacing: '-0.5px' }}
                >
                    <span style={{ color: 'oklch(0.7 0.21 47.78)' }}>Grow</span>
                    <span style={{ color: 'black' }}>Athlete</span>
                </span>
            </div>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-16">
        <div className="text-center mb-16">
          <div className="w-24 h-24 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <Clock className="w-12 h-12 text-orange-500" />
          </div>
          <h2 className="mb-2 text-gray-900 font-medium text-2xl px-2">Coming Soon</h2>
          <p className="text-gray-600 max-w-2xl mx-auto mb-8 text-lg">
            We're actively scouting and onboarding talented athletes across India. 
            Our platform will soon feature detailed profiles, performance stats, and inspiring stories.
          </p>
          <Button className="bg-orange-500 hover:bg-orange-600 text-white">
            Stay Updated
          </Button>
        </div>
        <div className="mb-16">
          <h3 className="text-center mb-8 text-gray-900 font-medium text-2xl">Planned Event Categories</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {upcomingEventTypes.map((event, index) => (
              <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
                <div className="text-center">
                  <div className="text-4xl mb-4">{event.icon}</div>
                  <h4 className="mb-2 text-gray-900 font-medium text-lg">{event.title}</h4>
                  <p className="text-gray-600 text-sm mb-4">{event.description}</p>
                  <Badge variant="outline" className="text-orange-600 border-orange-600">
                    {event.status}
                  </Badge>
                </div>
              </Card>
            ))}
          </div>
        </div>
        
      </div>
    </div>
  );
}