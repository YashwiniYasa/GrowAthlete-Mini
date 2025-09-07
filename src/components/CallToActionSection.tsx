import { Button } from './ui/button';

export function CallToActionSection() {
  return (
    <section id="join" className="py-20 bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 text-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-32 h-32 border border-orange-500/30 rounded-full"></div>
        <div className="absolute top-40 right-20 w-24 h-24 border border-orange-500/20 rounded-full"></div>
        <div className="absolute bottom-20 left-1/3 w-40 h-40 border border-orange-500/10 rounded-full"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 style={{ fontSize: '42px', fontWeight: '800' }} className="mb-6">
          Be Part of the Movement
        </h2>
        
        <p style={{ fontSize: '20px', fontWeight: '400', lineHeight: '1.6' }} className="mb-12 text-gray-300 max-w-3xl mx-auto">
          Be among the founding members who will help transform Indian sports. We're building this platform  
          for athletes like you. Your journey to greatness starts here.
        </p>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          <div className="group p-8 bg-white/10 backdrop-blur-sm rounded-2xl hover:bg-white/15 transition-all duration-300 hover:-translate-y-2">
            <div className="w-16 h-16 bg-orange-500 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
              <span className="text-2xl">🏆</span>
            </div>
            <h3 style={{ fontSize: '20px', fontWeight: '600' }} className="mb-4">
              Join as Athlete
            </h3>
            <p style={{ fontSize: '14px', fontWeight: '400', lineHeight: '1.5' }} className="text-gray-300 mb-6">
              Showcase your talent, connect with coaches, and get discovered by sponsors
            </p>
            <Button 
              size="lg"
              className="w-full bg-orange-500 hover:bg-orange-600 text-white border-0 transition-all duration-300 hover:scale-105"
            >
              Register Now
            </Button>
          </div>
          <div className="group p-8 bg-white/10 backdrop-blur-sm rounded-2xl hover:bg-white/15 transition-all duration-300 hover:-translate-y-2">
            <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
              <span className="text-2xl">🤝</span>
            </div>
            <h3 style={{ fontSize: '20px', fontWeight: '600' }} className="mb-4">
              Support as Sponsor
            </h3>
            <p style={{ fontSize: '14px', fontWeight: '400', lineHeight: '1.5' }} className="text-gray-300 mb-6">
              Invest in promising talent and be part of India's sporting success story
            </p>
            <Button 
              size="lg"
              variant="outline"
              className="w-full border-2 border-green-500 text-green-500 hover:bg-green-500 hover:text-white transition-all duration-300 hover:scale-105"
            >
              Partner With Us
            </Button>
          </div>
          <div className="group p-8 bg-white/10 backdrop-blur-sm rounded-2xl hover:bg-white/15 transition-all duration-300 hover:-translate-y-2">
            <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
              <span className="text-2xl">🎓</span>
            </div>
            <h3 style={{ fontSize: '20px', fontWeight: '600' }} className="mb-4">
              Mentor as Coach
            </h3>
            <p style={{ fontSize: '14px', fontWeight: '400', lineHeight: '1.5' }} className="text-gray-300 mb-6">
              Share your expertise and guide the next generation of champions
            </p>
            <Button 
              size="lg"
              variant="outline"
              className="w-full border-2 border-blue-500 text-blue-500 hover:bg-blue-500 hover:text-white transition-all duration-300 hover:scale-105"
            >
              Join as Coach
            </Button>
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-12 border-t border-white/20">
          <div className="text-center">
            <div style={{ fontSize: '28px', fontWeight: '800' }} className="text-orange-500 mb-2">
              0
            </div>
            <div style={{ fontSize: '14px', fontWeight: '500' }} className="text-gray-400">
              Athletes (Be Our First!)
            </div>
          </div>
          <div className="text-center">
            <div style={{ fontSize: '28px', fontWeight: '800' }} className="text-green-500 mb-2">
              Soon
            </div>
            <div style={{ fontSize: '14px', fontWeight: '500' }} className="text-gray-400">
              Coach Network
            </div>
          </div>
          <div className="text-center">
            <div style={{ fontSize: '28px', fontWeight: '800' }} className="text-blue-500 mb-2">
              Building
            </div>
            <div style={{ fontSize: '14px', fontWeight: '500' }} className="text-gray-400">
              Sponsor Partnerships
            </div>
          </div>
          <div className="text-center">
            <div style={{ fontSize: '28px', fontWeight: '800' }} className="text-purple-500 mb-2">
              All
            </div>
            <div style={{ fontSize: '14px', fontWeight: '500' }} className="text-gray-400">
              Sports Welcome
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}