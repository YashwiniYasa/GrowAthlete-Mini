export function EcosystemSection() {
  const ecosystemParts = [
    {
      icon: '🏆',
      title: 'Athletes',
      description: 'Talented individuals with dreams of sporting excellence',
      stats: 'Launching Soon',
      color: 'from-orange-500 to-red-500'
    },
    {
      icon: '🎓',
      title: 'Coaches',
      description: 'Experienced mentors providing world-class training',
      stats: 'Building Network',
      color: 'from-blue-500 to-indigo-500'
    },
    {
      icon: '🏛',
      title: 'Institutions',
      description: 'Schools, academies, and training centers',
      stats: 'Partnerships Starting',
      color: 'from-green-500 to-emerald-500'
    },
    {
      icon: '💼',
      title: 'Sponsors',
      description: 'Brands and organizations supporting athletic dreams',
      stats: 'Seeking Partners',
      color: 'from-purple-500 to-pink-500'
    }
  ];

  return (
    <section id="ecosystem" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 style={{ fontSize: '36px', fontWeight: '700' }} className="mb-4 text-gray-900">
            Ecosystem Support
          </h2>
          <p style={{ fontSize: '18px', fontWeight: '400' }} className="text-gray-600 max-w-3xl mx-auto">
            GrowAthlete is not just about athletes—it's about building a comprehensive support system 
            that nurtures talent at every level.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {ecosystemParts.map((part, index) => (
            <div 
              key={index}
              className="group relative overflow-hidden bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${part.color} opacity-5 group-hover:opacity-10 transition-opacity duration-300`}></div>
              
              <div className="relative p-8 text-center">
                <div className={`w-20 h-20 bg-gradient-to-br ${part.color} rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <span className="text-3xl">{part.icon}</span>
                </div>
                
                <h3 style={{ fontSize: '20px', fontWeight: '600' }} className="mb-3 text-gray-900">
                  {part.title}
                </h3>
                
                <p style={{ fontSize: '14px', fontWeight: '400', lineHeight: '1.5' }} className="text-gray-600 mb-4">
                  {part.description}
                </p>
                
                <div className={`inline-block px-4 py-2 bg-gradient-to-r ${part.color} text-white rounded-full`}>
                  <span style={{ fontSize: '12px', fontWeight: '600' }}>{part.stats}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-16 text-center">
          <div className="relative max-w-4xl mx-auto">
            <div className="bg-gradient-to-r from-gray-50 to-gray-100 rounded-2xl p-8">
              <h3 style={{ fontSize: '24px', fontWeight: '600' }} className="mb-6 text-gray-900">
                How Our Ecosystem Works
              </h3>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center mb-2">
                    <span className="text-white" style={{ fontSize: '14px', fontWeight: '600' }}>1</span>
                  </div>
                  <span style={{ fontSize: '12px', fontWeight: '500' }} className="text-gray-700 text-center">
                    Athletes Register
                  </span>
                </div>
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center mb-2">
                    <span className="text-white" style={{ fontSize: '14px', fontWeight: '600' }}>2</span>
                  </div>
                  <span style={{ fontSize: '12px', fontWeight: '500' }} className="text-gray-700 text-center">
                    Coaches Connect
                  </span>
                </div>
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center mb-2">
                    <span className="text-white" style={{ fontSize: '14px', fontWeight: '600' }}>3</span>
                  </div>
                  <span style={{ fontSize: '12px', fontWeight: '500' }} className="text-gray-700 text-center">
                    Institutions Support
                  </span>
                </div>
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center mb-2">
                    <span className="text-white" style={{ fontSize: '14px', fontWeight: '600' }}>4</span>
                  </div>
                  <span style={{ fontSize: '12px', fontWeight: '500' }} className="text-gray-700 text-center">
                    Sponsors Invest
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}