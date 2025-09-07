import { ImageWithFallback } from './figma/ImageWithFallback';
import { Button } from './ui/button';

export function HeroSection() {
  return (
    <section id="hero" className="relative h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1707608423024-d197866b44c3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaW5lbWF0aWMlMjBzcG9ydHMlMjBzdGFkaXVtJTIwYXRtb3NwaGVyaWN8ZW58MXx8fHwxNzU3MDEzNjU4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Cinematic sports stadium atmosphere"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/50 to-black/70"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-black/20 via-transparent to-black/20"></div>
      </div>
      <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
        <h1 style={{ fontSize: '48px', fontWeight: '800', lineHeight: '1.25' }} className="mb-6 sm:text-5xl lg:text-6xl drop-shadow-lg">
           Empowering the Next
          <br />
          <span className="text-orange-400"> Generation of Athletes</span>
        </h1>
        
        <p style={{ fontSize: '20px', fontWeight: '400', lineHeight: '1.6' }} className="mb-8 text-gray-100 max-w-2xl mx-auto drop-shadow-md">
          GrowAthlete empowers young athletes with visibility, mentorship, and opportunities to shine globally.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button 
            size="lg" 
            className="bg-orange-500 hover:bg-orange-600 text-white border-0 px-8 py-4 h-auto transition-all duration-300 shadow-lg hover:shadow-xl"
            style={{ fontSize: '16px', fontWeight: '600' }}
          >
            🚀 Join as Athlete
          </Button>
        </div>
      </div>
    </section>
  );
}