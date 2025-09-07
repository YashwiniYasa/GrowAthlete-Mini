export function ProblemVisionSection() {
  const stats = [
    { number: '317M', label: 'Active Sports Players in India', icon: '🏃‍♀️' },
    { number: '35', label: 'Olympic Medals Since 1900', icon: '🏅' },
    { number: '1.4B', label: 'Population with Untapped Talent', icon: '🇮🇳' }
  ];

  const problems = [
    { icon: '🚫', text: 'Lack of early identification' },
    { icon: '🚫', text: 'Minimal digital visibility' },
    { icon: '🚫', text: 'Weak sponsorship pathways' },
    { icon: '🚫', text: 'Limited development opportunities' }
  ];

  return (
    <section id="problem-vision" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 style={{ fontSize: '36px', fontWeight: '700' }} className="mb-8 text-gray-900">
              The Numbers Tell the Story
            </h2>
            <div className="space-y-6">
              {stats.map((stat, index) => (
                <div key={index} className="flex items-center space-x-4 p-6 bg-white rounded-lg shadow-sm">
                  <div className="text-4xl">{stat.icon}</div>
                  <div>
                    <div style={{ fontSize: '32px', fontWeight: '800' }} className="text-orange-500">
                      {stat.number}
                    </div>
                    <div style={{ fontSize: '16px', fontWeight: '500' }} className="text-gray-600">
                      {stat.label}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h3 style={{ fontSize: '28px', fontWeight: '700' }} className="mb-6 text-gray-900">
              The Problem
            </h3>
            <div className="space-y-4 mb-8">
              {problems.map((problem, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <span className="text-xl">{problem.icon}</span>
                  <span style={{ fontSize: '16px', fontWeight: '500' }} className="text-gray-700">
                    {problem.text}
                  </span>
                </div>
              ))}
            </div>

            <div className="p-6 bg-gradient-to-r from-orange-500 to-orange-600 rounded-lg text-white">
              <h3 style={{ fontSize: '24px', fontWeight: '700' }} className="mb-4">
                Our Vision
              </h3>
              <p style={{ fontSize: '16px', fontWeight: '400', lineHeight: '1.6' }}>
                We believe India doesn't lack talent—it lacks systems. GrowAthlete is building that system 
                to identify, nurture, and showcase the incredible athletic potential that exists across our nation.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}