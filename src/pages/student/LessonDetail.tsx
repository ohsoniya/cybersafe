import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle, Trophy, AlertCircle } from 'lucide-react';
import { lessons } from '../../data/lessons';
import { useData } from '../../context/DataContext';
import { QuizQuestion } from '../../types';

const LessonDetail: React.FC = () => {
  const { lessonId } = useParams<{ lessonId: string }>();
  const navigate = useNavigate();
  const { userProgress, updateProgress } = useData();
  
  const lesson = lessons.find(l => l.id === lessonId);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<{ [key: number]: number }>({});
  const [showResults, setShowResults] = useState(false);
  const [quizStarted, setQuizStarted] = useState(false);

  if (!lesson) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Lesson Not Found</h1>
          <Link
            to="/student/lessons"
            className="text-blue-600 hover:text-blue-800 font-medium"
          >
            ← Back to Lessons
          </Link>
        </div>
      </div>
    );
  }

  const isCompleted = userProgress?.completedLessons?.includes(lesson.id);
  const previousScore = userProgress?.quizScores?.[lesson.id];
  const currentQuestion = lesson.quiz[currentQuestionIndex];
  
  const calculateScore = () => {
    const correctAnswers = lesson.quiz.filter((question, index) => 
      selectedAnswers[index] === question.correctAnswer
    ).length;
    return Math.round((correctAnswers / lesson.quiz.length) * 100);
  };

  const handleAnswerSelect = (answerIndex: number) => {
    setSelectedAnswers({
      ...selectedAnswers,
      [currentQuestionIndex]: answerIndex
    });
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < lesson.quiz.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      setShowResults(true);
      const score = calculateScore();
      updateProgress(lesson.id, score);
    }
  };

  const handleStartQuiz = () => {
    setQuizStarted(true);
    if (!isCompleted) {
      updateProgress(lesson.id);
    }
  };

  const handleRetakeQuiz = () => {
    setSelectedAnswers({});
    setCurrentQuestionIndex(0);
    setShowResults(false);
    setQuizStarted(true);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-6">
        <Link
          to="/student/lessons"
          className="inline-flex items-center text-blue-600 hover:text-blue-800 font-medium mb-4"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Lessons
        </Link>
        
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">{lesson.title}</h1>
            {isCompleted && (
              <div className="flex items-center space-x-2 text-green-600">
                <CheckCircle className="h-5 w-5" />
                <span className="font-medium">Completed</span>
                {previousScore !== undefined && (
                  <>
                    <span>•</span>
                    <span>Previous Score: {previousScore}%</span>
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {!quizStarted && !showResults && (
        <div className="space-y-8">
          {/* Lesson Content */}
          <div className="bg-white rounded-xl shadow-lg p-8">
            <div className="prose max-w-none">
              <p className="text-lg leading-relaxed text-gray-700 mb-6">
                {lesson.content}
              </p>
              
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Key Points to Remember:</h3>
              <ul className="space-y-3">
                {lesson.keyPoints.map((point, index) => (
                  <li key={index} className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-green-600 mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Quiz Introduction */}
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-8 border border-blue-200">
            <div className="text-center">
              <Trophy className="h-12 w-12 text-blue-600 mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Ready for the Quiz?
              </h2>
              <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
                Test your understanding with {lesson.quiz.length} questions. 
                You need to answer all questions to complete the lesson.
              </p>
              
              {previousScore !== undefined && (
                <div className="mb-6 p-4 bg-white rounded-lg border border-gray-200 max-w-md mx-auto">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-700">Your best score:</span>
                    <div className="flex items-center space-x-1">
                      <Trophy className="h-4 w-4 text-yellow-600" />
                      <span className="font-bold text-gray-900">{previousScore}%</span>
                    </div>
                  </div>
                </div>
              )}
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  onClick={handleStartQuiz}
                  className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors flex items-center justify-center space-x-2"
                >
                  <span>{previousScore !== undefined ? 'Retake Quiz' : 'Start Quiz'}</span>
                  <ArrowRight className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {quizStarted && !showResults && (
        <div className="bg-white rounded-xl shadow-lg p-8">
          <div className="mb-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold text-gray-900">
                Question {currentQuestionIndex + 1} of {lesson.quiz.length}
              </h2>
              <div className="text-sm text-gray-500">
                Progress: {Math.round(((currentQuestionIndex + 1) / lesson.quiz.length) * 100)}%
              </div>
            </div>
            
            <div className="bg-gray-200 rounded-full h-2 mb-6">
              <div 
                className="bg-blue-600 rounded-full h-2 transition-all duration-300"
                style={{ width: `${((currentQuestionIndex + 1) / lesson.quiz.length) * 100}%` }}
              ></div>
            </div>
          </div>

          <div className="mb-8">
            <h3 className="text-lg font-medium text-gray-900 mb-6">
              {currentQuestion.question}
            </h3>
            
            <div className="space-y-3">
              {currentQuestion.options.map((option, optionIndex) => (
                <label
                  key={optionIndex}
                  className={`block p-4 rounded-lg border-2 cursor-pointer transition-all ${
                    selectedAnswers[currentQuestionIndex] === optionIndex
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  <input
                    type="radio"
                    name={`question-${currentQuestionIndex}`}
                    value={optionIndex}
                    checked={selectedAnswers[currentQuestionIndex] === optionIndex}
                    onChange={() => handleAnswerSelect(optionIndex)}
                    className="sr-only"
                  />
                  <span className="text-gray-900">{option}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="flex justify-between">
            <button
              onClick={() => setCurrentQuestionIndex(Math.max(0, currentQuestionIndex - 1))}
              disabled={currentQuestionIndex === 0}
              className="px-6 py-2 text-gray-600 hover:text-gray-800 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Previous
            </button>
            
            <button
              onClick={handleNextQuestion}
              disabled={selectedAnswers[currentQuestionIndex] === undefined}
              className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center space-x-2"
            >
              <span>{currentQuestionIndex === lesson.quiz.length - 1 ? 'Finish Quiz' : 'Next'}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {showResults && (
        <div className="space-y-6">
          <div className="bg-white rounded-xl shadow-lg p-8 text-center">
            <div className="mb-6">
              {calculateScore() >= 70 ? (
                <CheckCircle className="h-16 w-16 text-green-600 mx-auto mb-4" />
              ) : (
                <AlertCircle className="h-16 w-16 text-yellow-600 mx-auto mb-4" />
              )}
              
              <h2 className="text-3xl font-bold text-gray-900 mb-2">
                Quiz Complete!
              </h2>
              
              <div className="text-4xl font-bold mb-4">
                <span className={calculateScore() >= 70 ? 'text-green-600' : 'text-yellow-600'}>
                  {calculateScore()}%
                </span>
              </div>
              
              <p className="text-gray-600 mb-6">
                {calculateScore() >= 70 
                  ? 'Excellent work! You have a strong understanding of this topic.'
                  : 'Good effort! Consider reviewing the lesson and retaking the quiz to improve your score.'
                }
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={handleRetakeQuiz}
                className="border-2 border-blue-600 text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-blue-600 hover:text-white transition-colors"
              >
                Retake Quiz
              </button>
              
              <Link
                to="/student/lessons"
                className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
              >
                Continue Learning
              </Link>
            </div>
          </div>

          {/* Review Answers */}
          <div className="bg-white rounded-xl shadow-lg p-8">
            <h3 className="text-xl font-semibold text-gray-900 mb-6">Quiz Review</h3>
            
            <div className="space-y-6">
              {lesson.quiz.map((question, questionIndex) => {
                const userAnswer = selectedAnswers[questionIndex];
                const isCorrect = userAnswer === question.correctAnswer;
                
                return (
                  <div key={questionIndex} className="border-b border-gray-200 pb-6 last:border-b-0">
                    <div className="flex items-start space-x-3 mb-3">
                      {isCorrect ? (
                        <CheckCircle className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                      ) : (
                        <AlertCircle className="h-5 w-5 text-red-600 mt-0.5 flex-shrink-0" />
                      )}
                      <div className="flex-grow">
                        <p className="font-medium text-gray-900 mb-2">{question.question}</p>
                        
                        <div className="space-y-2 mb-3">
                          {question.options.map((option, optionIndex) => (
                            <div
                              key={optionIndex}
                              className={`p-2 rounded text-sm ${
                                optionIndex === question.correctAnswer
                                  ? 'bg-green-100 text-green-800 font-medium'
                                  : userAnswer === optionIndex && !isCorrect
                                  ? 'bg-red-100 text-red-800'
                                  : 'text-gray-600'
                              }`}
                            >
                              {option}
                              {optionIndex === question.correctAnswer && ' ✓'}
                              {userAnswer === optionIndex && !isCorrect && ' ✗'}
                            </div>
                          ))}
                        </div>
                        
                        <p className="text-sm text-gray-600 bg-gray-50 p-3 rounded">
                          <strong>Explanation:</strong> {question.explanation}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default LessonDetail;