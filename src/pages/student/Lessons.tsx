import React from 'react';
import { Link } from 'react-router-dom';
import { Book, CheckCircle, Clock, Trophy, ArrowRight } from 'lucide-react';
import { lessons } from '../../data/lessons';
import { useData } from '../../context/DataContext';

const Lessons: React.FC = () => {
  const { userProgress } = useData();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Cyber Safety Lessons</h1>
        <p className="text-gray-600">
          Learn essential skills to protect yourself and others from cyber threats.
        </p>
      </div>

      {/* Progress Overview */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl text-white p-8 mb-8">
        <div className="grid md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="flex items-center justify-center mb-2">
              <Book className="h-8 w-8" />
            </div>
            <div className="text-2xl font-bold">
              {userProgress?.completedLessons?.length || 0} / {lessons.length}
            </div>
            <div className="text-blue-100">Lessons Completed</div>
          </div>
          
          <div className="text-center">
            <div className="flex items-center justify-center mb-2">
              <Trophy className="h-8 w-8" />
            </div>
            <div className="text-2xl font-bold">
              {userProgress?.quizScores 
                ? Math.round(Object.values(userProgress.quizScores).reduce((a, b) => a + b, 0) / Object.keys(userProgress.quizScores).length) 
                : 0}%
            </div>
            <div className="text-blue-100">Average Score</div>
          </div>
          
          <div className="text-center">
            <div className="flex items-center justify-center mb-2">
              <Clock className="h-8 w-8" />
            </div>
            <div className="text-2xl font-bold">
              {Math.round(((userProgress?.completedLessons?.length || 0) / lessons.length) * 100)}%
            </div>
            <div className="text-blue-100">Progress</div>
          </div>
        </div>
        
        <div className="mt-6">
          <div className="bg-white bg-opacity-20 rounded-full h-3">
            <div 
              className="bg-white rounded-full h-3 transition-all duration-500"
              style={{ width: `${((userProgress?.completedLessons?.length || 0) / lessons.length) * 100}%` }}
            ></div>
          </div>
        </div>
      </div>

      {/* Lessons Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {lessons.map((lesson, index) => {
          const isCompleted = userProgress?.completedLessons?.includes(lesson.id);
          const score = userProgress?.quizScores?.[lesson.id];
          
          return (
            <div key={lesson.id} className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden hover:shadow-xl transition-all transform hover:-translate-y-1">
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-2">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                      isCompleted ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'
                    }`}>
                      {index + 1}
                    </div>
                    <div>
                      <span className={`text-xs font-medium px-2 py-1 rounded-full ${
                        isCompleted ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'
                      }`}>
                        {isCompleted ? 'Completed' : 'Available'}
                      </span>
                    </div>
                  </div>
                  {isCompleted && (
                    <CheckCircle className="h-6 w-6 text-green-600" />
                  )}
                </div>
                
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{lesson.title}</h3>
                <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                  {lesson.content.substring(0, 120)}...
                </p>
                
                <div className="mb-4">
                  <h4 className="text-sm font-medium text-gray-700 mb-2">Key Topics:</h4>
                  <ul className="text-xs text-gray-600 space-y-1">
                    {lesson.keyPoints.slice(0, 3).map((point, pointIndex) => (
                      <li key={pointIndex} className="flex items-start">
                        <span className="text-blue-600 mr-2">•</span>
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
                
                {isCompleted && score !== undefined && (
                  <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-lg">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-green-700">Quiz Score:</span>
                      <div className="flex items-center space-x-1">
                        <Trophy className="h-4 w-4 text-green-600" />
                        <span className="text-sm font-bold text-green-700">{score}%</span>
                      </div>
                    </div>
                  </div>
                )}
                
                <Link
                  to={`/student/lessons/${lesson.id}`}
                  className="block w-full text-center bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 px-4 rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all font-medium flex items-center justify-center space-x-2"
                >
                  <span>{isCompleted ? 'Review Lesson' : 'Start Lesson'}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          );
        })}
      </div>

      {/* Call to Action */}
      <div className="mt-12 bg-gradient-to-r from-teal-50 to-blue-50 rounded-2xl p-8 border border-teal-200">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Ready to Become Cyber Safe?
          </h2>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            Complete all lessons and quizzes to build your knowledge and protect yourself 
            and your peers from cyber threats. Your safety matters!
          </p>
          {userProgress?.completedLessons?.length === lessons.length ? (
            <div className="inline-flex items-center space-x-2 text-green-700 bg-green-100 px-6 py-3 rounded-full font-semibold">
              <CheckCircle className="h-5 w-5" />
              <span>Congratulations! You've completed all lessons!</span>
            </div>
          ) : (
            <Link
              to={`/student/lessons/${lessons.find(l => !userProgress?.completedLessons?.includes(l.id))?.id || lessons[0].id}`}
              className="inline-flex items-center space-x-2 bg-teal-600 text-white px-6 py-3 rounded-lg hover:bg-teal-700 transition-colors font-semibold"
            >
              <span>Continue Learning</span>
              <ArrowRight className="h-5 w-5" />
            </Link>
          )}
        </div>
      </div>
    </div>
  );
};

export default Lessons;