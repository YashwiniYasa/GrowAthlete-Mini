import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin, FaYoutube } from "react-icons/fa";
export function Footer() {
  const footerLinks = {
    'Platform': [
      'Athletes',
      'Sponsors',
      'Institutions'
    ],
    'Company': [
      'About Us',
      'Mission',
      'Team',
      'Careers'
    ],
    'Resources': [
      'Blog',
      'Success Stories',
      'Help Center',
      'Contact'
    ],
    'Legal': [
      'Privacy Policy',
      'Terms of Service',
      'Cookie Policy',
      'Disclaimer'
    ]
  };

  const socialLinks = [
    { name: 'Facebook', icon: <FaFacebook />, url: '#' },
    { name: 'Twitter', icon: <FaTwitter />, url: '#' },
    { name: 'Instagram', icon: <FaInstagram />, url: '#' },
    { name: 'LinkedIn', icon: <FaLinkedin />, url: '#' },
    { name: 'YouTube', icon: <FaYoutube />, url: '#' }
  ];


  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-6 gap-8">
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <img 
                src="/GA copy.jpg" 
                alt="GA" 
                className="w-12 h-12 rounded-full shadow-md"
              />
              <div>
                <span style={{ fontSize: '24px', fontWeight: '700' , color:'oklch(0.7 0.21 47.78)'}}>Grow</span><span style={{ fontSize: '24px', fontWeight: '700' , color:'white'}}>Athlete</span>
              </div>
              
            </div>
            <p style={{ fontSize: '14px', fontWeight: '400', lineHeight: '1.6' }} className="text-gray-400 mb-6 max-w-sm">
              Building the platform to empower Indian athletes with visibility, mentorship, and opportunities to shine globally. 
              Join us in creating the path to sporting glory.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.url}
                  className="w-10 h-10 bg-gray-800 hover:bg-orange-500 rounded-lg flex items-center justify-center transition-colors duration-300"
                  title={social.name}
                >
                  <span className="text-lg">{social.icon}</span>
                </a>
              ))}
            </div>
          </div>
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 style={{ fontSize: '16px', fontWeight: '600' }} className="mb-4 text-white">
                {category}
              </h4>
              <ul className="space-y-2">
                {links.map((link, index) => (
                  <li key={index}>
                    <a 
                      href="#" 
                      style={{ fontSize: '14px', fontWeight: '400' }}
                      className="text-gray-400 hover:text-orange-500 transition-colors duration-200"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>



        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center">
          <p style={{ fontSize: '14px', fontWeight: '400' }} className="text-gray-400">
            © 2024 GrowAthlete. All rights reserved. Building India's sporting future.
          </p>
        </div>
      </div>
    </footer>
  );
}