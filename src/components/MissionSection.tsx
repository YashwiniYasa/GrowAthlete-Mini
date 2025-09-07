export function MissionSection() {
  const missions = [
    {
      icon: '🌱',
      title: 'Identify & Nurture',
      description: 'Spot young talent early and give them visibility to unlock opportunities.',
      color: 'from-green-400 to-green-600'
    },
    {
      icon: '🏋️',
      title: 'Training & Development',
      description: 'Connect athletes with training opportunities and development programs.',
      color: 'from-blue-400 to-blue-600'
    },
    {
      icon: '📱',
      title: 'Digital Visibility',
      description: 'Create compelling athlete profiles and showcase their journey to global audiences.',
      color: 'from-purple-400 to-purple-600'
    },
    {
      icon: '💰',
      title: 'Sponsorship Bridge',
      description: 'Connect promising talent with sponsors and brands for financial support.',
      color: 'from-orange-400 to-orange-600'
    }
  ];

  return (
    <section id="mission" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 style={{ fontSize: '36px', fontWeight: '700' }} className="mb-4 text-gray-900">
            Our Mission
          </h2>
          <p style={{ fontSize: '18px', fontWeight: '400' }} className="text-gray-600 max-w-2xl mx-auto">
            Building a comprehensive ecosystem to transform Indian sports from the ground up
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {missions.map((mission, index) => (
            <div 
              key={index}
              className="group p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border border-gray-100"
            >
              <div className={`w-16 h-16 bg-gradient-to-r ${mission.color} rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                <span className="text-2xl">{mission.icon}</span>
              </div>
              <h3 style={{ fontSize: '20px', fontWeight: '600' }} className="mb-3 text-gray-900">
                {mission.title}
              </h3>
              <p style={{ fontSize: '14px', fontWeight: '400', lineHeight: '1.5' }} className="text-gray-600">
                {mission.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}