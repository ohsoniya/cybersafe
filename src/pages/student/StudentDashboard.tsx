import React from 'react';
import { Link } from 'react-router-dom';
import { Book, AlertTriangle, Trophy, Clock, ArrowRight, CheckCircle } from 'lucide-react';
import { useData } from '../../context/DataContext';
import { useAuth } from '../../context/AuthContext';
import { lessons } from '../../data/lessons';

const StudentDashboard: React.FC = () => {
  const { userProgress } = useData();
  const { user } = useAuth();

  const completedLessons = userProgress?.completedLessons?.length || 0;
  const totalLessons = lessons.length;
  const averageScore = userProgress?.quizScores 
    ? Math.round(Object.values(userProgress.quizScores).reduce((a, b) => a + b, 0) / Object.keys(userProgress.quizScores).length) 
    : 0;

  const quickActions = [
    {
      title: 'Report Incident',
      description: 'Report cyberbullying or harassment safely',
      icon: <AlertTriangle className="h-8 w-8 text-red-600" />,
      link: '/student/report',
      color: 'border-red-200 hover:border-red-300 hover:shadow-red-100',
      urgent: true
    },
    {
      title: 'Start Learning',
      description: 'Begin with cyber safety lessons',
      icon: <Book className="h-8 w-8 text-blue-600" />,
      link: '/student/lessons',
      color: 'border-blue-200 hover:border-blue-300 hover:shadow-blue-100',
      urgent: false
    }
  ];

  const recentLessons = lessons.slice(0, 3);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Welcome back, {user?.name}!
        </h1>
        <p className="text-gray-600">Your cyber safety learning journey continues here.</p>
      </div>

      {/* Progress Overview */}
      <div className="grid md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-lg p-6 border border-blue-100">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center">
              <Book className="h-8 w-8 text-blue-600 mr-3" />
              <div>
                <h3 className="font-semibold text-gray-900">Lessons Completed</h3>
                <p className="text-sm text-gray-600">Your learning progress</p>
              </div>
            </div>
          </div>
          <div className="flex items-end space-x-2">
            <span className="text-3xl font-bold text-blue-600">{completedLessons}</span>
            <span className="text-gray-500">/ {totalLessons}</span>
          </div>
          <div className="mt-3 bg-gray-200 rounded-full h-2">
            <div 
              className="bg-blue-600 rounded-full h-2 transition-all duration-500"
              style={{ width: `${(completedLessons / totalLessons) * 100}%` }}
            ></div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6 border border-green-100">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center">
              <Trophy className="h-8 w-8 text-green-600 mr-3" />
              <div>
                <h3 className="font-semibold text-gray-900">Average Score</h3>
                <p className="text-sm text-gray-600">Quiz performance</p>
              </div>
            </div>
          </div>
          <div className="flex items-end space-x-2">
            <span className="text-3xl font-bold text-green-600">{averageScore}</span>
            <span className="text-gray-500">%</span>
          </div>
          <div className="mt-3 bg-gray-200 rounded-full h-2">
            <div 
              className="bg-green-600 rounded-full h-2 transition-all duration-500"
              style={{ width: `${averageScore}%` }}
            ></div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6 border border-purple-100">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center">
              <Clock className="h-8 w-8 text-purple-600 mr-3" />
              <div>
                <h3 className="font-semibold text-gray-900">Last Activity</h3>
                <p className="text-sm text-gray-600">Recent engagement</p>
              </div>
            </div>
          </div>
          <span className="text-lg text-purple-600 font-medium">
            {userProgress?.lastActivity 
              ? new Date(userProgress.lastActivity).toLocaleDateString()
              : 'No activity yet'
            }
          </span>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Quick Actions</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {quickActions.map((action, index) => (
            <Link
              key={index}
              to={action.link}
              className={`block bg-white rounded-xl shadow-lg p-6 border-2 transition-all hover:shadow-xl transform hover:-translate-y-1 ${action.color}`}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    {action.icon}
                  </div>
                  <div className="flex-grow">
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      {action.title}
                      {action.urgent && (
                        <span className="ml-2 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
                          Urgent
                        </span>
                      )}
                    </h3>
                    <p className="text-gray-600">{action.description}</p>
                  </div>
                </div>
                <ArrowRight className="h-5 w-5 text-gray-400" />
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Recent Lessons */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Available Lessons</h2>
          <Link
            to="/student/lessons"
            className="text-blue-600 hover:text-blue-800 font-medium flex items-center space-x-1"
          >
            <span>View all lessons</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {recentLessons.map((lesson) => {
            const isCompleted = userProgress?.completedLessons?.includes(lesson.id);
            const score = userProgress?.quizScores?.[lesson.id];
            
            return (
              <div key={lesson.id} className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden">
                <div className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="text-lg font-semibold text-gray-900">{lesson.title}</h3>
                    {isCompleted && (
                      <CheckCircle className="h-6 w-6 text-green-600 flex-shrink-0" />
                    )}
                  </div>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                    {lesson.content.substring(0, 120)}...
                  </p>
                  
                  {isCompleted && score !== undefined && (
                    <div className="mb-4 p-3 bg-green-50 rounded-lg">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-green-700">Quiz Score:</span>
                        <span className="text-sm font-bold text-green-700">{score}%</span>
                      </div>
                    </div>
                  )}
                  
                  <Link
                    to={`/student/lessons/${lesson.id}`}
                    className="block w-full text-center bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    {isCompleted ? 'Review Lesson' : 'Start Lesson'}
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Emergency Notice */}
      <div className="bg-gradient-to-r from-red-50 to-pink-50 border border-red-200 rounded-xl p-6">
        <div className="flex items-start space-x-4">
          <AlertTriangle className="h-6 w-6 text-red-600 flex-shrink-0 mt-1" />
          <div>
            <h3 className="text-lg font-semibold text-red-900 mb-2">
              Need Immediate Help?
            </h3>
            <p className="text-red-700 mb-4">
              If you're in immediate danger or experiencing urgent threats, contact emergency services immediately.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="tel:02322253000"
                className="bg-red-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-red-700 transition-colors"
              >
                Emergency: 02322253000
              </a>
              <a
                href="tel:555-0123"
                className="border border-red-600 text-red-600 px-4 py-2 rounded-lg font-medium hover:bg-red-600 hover:text-white transition-colors"
              >
                Campus Security
              </a>
              <Link
                to="/student/report"
                className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors"
              >
                Report Online
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;