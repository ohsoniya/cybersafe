import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, Users, BookOpen, AlertTriangle, CheckCircle, ArrowRight } from 'lucide-react';

const Home: React.FC = () => {
  const features = [
    {
      icon: <Shield className="h-8 w-8 text-blue-600" />,
      title: 'Secure Reporting',
      description: 'Report cyber incidents safely and confidentially with our secure platform.'
    },
    {
      icon: <BookOpen className="h-8 w-8 text-teal-600" />,
      title: 'Educational Resources',
      description: 'Learn about cyber safety through interactive lessons and quizzes.'
    },
    {
      icon: <Users className="h-8 w-8 text-purple-600" />,
      title: 'Committee Support',
      description: 'Connect with trained professionals who can help resolve your concerns.'
    },
    {
      icon: <CheckCircle className="h-8 w-8 text-green-600" />,
      title: 'Case Tracking',
      description: 'Monitor the progress of your reports through our transparent system.'
    }
  ];

  // const stats = [
  //   { number: '1,200+', label: 'Students Protected' },
  //   { number: '95%', label: 'Cases Resolved' },
  //   { number: '24/7', label: 'Support Available' },
  //   { number: '100%', label: 'Confidential' }
  // ];
  
  const stats = [
  {
    icon: <Shield className="h-10 w-10 text-blue-600 mb-3 mx-auto" />,
    label: 'Students Cyber Protection',
  },
  {
    icon: <CheckCircle className="h-10 w-10 text-green-600 mb-3 mx-auto" />,
    label: 'Cases Resolution',
  },
  {
    icon: <AlertTriangle className="h-10 w-10 text-yellow-500 mb-3 mx-auto" />,
    label: '24/7 Support Available',
  },
  {
    icon: <Users className="h-10 w-10 text-purple-600 mb-3 mx-auto" />,
    label: 'Confidential Reporting',
  },
];


  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-600 via-blue-700 to-purple-800 text-white">
        <div className="absolute inset-0 bg-black opacity-10"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Your Safety is Our Priority
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-blue-100 max-w-3xl mx-auto">
              CyberSafe Campus provides a secure platform for reporting cyber incidents, 
              learning about online safety, and getting support from your college community.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/register"
                className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-all transform hover:scale-105 shadow-lg"
              >
                Get Started Today
              </Link>
              <Link
                to="/student/lessons"
                className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white hover:text-blue-600 transition-all transform hover:scale-105"
              >
                Learn About Safety
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                {stat.icon}
                <div className="text-xl md:text-2xl font-semibold text-blue-700">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              How We Keep You Safe
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Our comprehensive platform combines reporting, education, and support 
              to create a safer digital environment for everyone.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1"
              >
                <div className="mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Emergency Section */}
      <section className="py-16 bg-red-50 border-t border-b border-red-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
            <div className="flex items-center justify-center mb-6">
              <AlertTriangle className="h-12 w-12 text-red-600" />
            </div>
            <div className="text-center">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                Need Immediate Help?
              </h2>
              <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
                If you're in immediate danger or experiencing urgent threats, 
                don't wait. Contact emergency services or campus security right away.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="tel:02322253000"
                  className="bg-red-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-red-700 transition-colors"
                >
                  Emergency: 02322253000
                </a>
                <a
                  href="tel:555-0123"
                  className="border-2 border-red-600 text-red-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-red-600 hover:text-white transition-colors"
                >
                  Campus Security
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Make Campus Safer?
          </h2>
          <p className="text-xl mb-8 text-blue-100 max-w-2xl mx-auto">
            Join thousands of students who are already using CyberSafe Campus 
            to protect themselves and others from cyber threats.
          </p>
          <Link
            to="/register"
            className="inline-flex items-center space-x-2 bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-all transform hover:scale-105"
          >
            <span>Start Your Safety Journey</span>
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;