import { useState, useEffect } from 'react';
import { text } from 'stream/consumers';

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };
  const navLinks = [
    { label: 'Home', id: 'hero' },
    { label: 'Problem & Vision', id: 'problem-vision' },
    { label: 'Mission', id: 'mission' },
    { label: 'Athletes', id: 'upcoming-athletes' },
    { label: 'Events', id: 'upcoming-events' },
    { label: 'Contact', id: 'testimonials' }

  ];

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-white shadow-lg border-b border-gray-200' 
          : 'bg-white shadow-md'
      }`}
    >
      <div className=" px-4 sm:px-6 lg:px-8">
  
        <div className="flex justify-between items-center h-16">
          <div 
            className="cursor-pointer flex items-center space-x-2"
            onClick={() => scrollToSection('hero')}
          >
            <img 
              src="/GA copy.jpg" 
              alt="GA" 
              className="w-12 h-12 rounded-full shadow-md"
            />
            <span 
              className="text-xl font-black"
              style={{ fontFamily: 'Montserrat, sans-serif', letterSpacing: "-0.5px" }}
            >
              <span style={{ fontSize: '22px', fontWeight: '700', color: 'oklch(0.7 0.21 47.78)' }}>
                Grow
              </span>
              <span style={{ fontSize: '22px', fontWeight: '700', color: 'black' }}>
                Athlete
              </span>
            </span>

          </div>
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className="relative text-lg font-black font-450 text-black-200 transition-colors duration-300 hover:text-orange-500"

              >
                {link.label}
               
                <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-orange-500 transition-all duration-300 hover:w-full"></span>
              </button>
            ))}
          </div>
          <div className="md:hidden">
            <button 
              style={{ fontSize: '24px', color: '#030213' }}
              className="hover:text-orange-500 transition-colors"
            >
              ☰
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}