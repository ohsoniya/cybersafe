import React, { useState } from 'react';
import { AlertTriangle, Upload, Send, CheckCircle } from 'lucide-react';
import { useData } from '../../context/DataContext';
import { useAuth } from '../../context/AuthContext';

const Report: React.FC = () => {
  const { addReport } = useData();
  const { user } = useAuth();
  
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    severity: '',
    attachments: []
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const categories = [
    { value: 'cyberbullying', label: 'Cyberbullying' },
    { value: 'harassment', label: 'Online Harassment' },
    { value: 'stalking', label: 'Cyberstalking' },
    { value: 'identity_theft', label: 'Identity Theft' },
    { value: 'other', label: 'Other' }
  ];

  const severityLevels = [
    { value: 'low', label: 'Low - Minor incident', color: 'text-green-600' },
    { value: 'medium', label: 'Medium - Concerning behavior', color: 'text-yellow-600' },
    { value: 'high', label: 'High - Serious threat', color: 'text-orange-600' },
    { value: 'critical', label: 'Critical - Immediate danger', color: 'text-red-600' }
  ];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      addReport({
        studentId: user!.id,
        studentName: user!.name,
        title: formData.title,
        description: formData.description,
        category: formData.category as any,
        severity: formData.severity as any,
        status: 'pending',
        attachments: formData.attachments
      });
      
      setSubmitted(true);
    } catch (error) {
      console.error('Failed to submit report:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-xl shadow-lg p-8 text-center">
          <CheckCircle className="h-16 w-16 text-green-600 mx-auto mb-6" />
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Report Submitted Successfully</h1>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            Thank you for reporting this incident. Your safety is our priority, and we take all reports seriously. 
            Our team will review your submission and contact you within 24-48 hours.
          </p>
          
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-6 text-left">
            <h3 className="font-semibold text-blue-900 mb-3">What happens next?</h3>
            <ul className="text-blue-800 space-y-2 text-sm">
              <li>• Your report has been assigned a case number and forwarded to our safety team</li>
              <li>• You will receive an email confirmation with your case details</li>
              <li>• A trained counselor may contact you for additional information</li>
              <li>• We will work with appropriate authorities if necessary</li>
              <li>• You can check the status of your report anytime through your dashboard</li>
            </ul>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => {
                setSubmitted(false);
                setFormData({
                  title: '',
                  description: '',
                  category: '',
                  severity: '',
                  attachments: []
                });
              }}
              className="border-2 border-blue-600 text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-blue-600 hover:text-white transition-colors"
            >
              Submit Another Report
            </button>
            <a
              href="/student/dashboard"
              className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              Go to Dashboard
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Report an Incident</h1>
        <p className="text-gray-600 mb-6">
          Your safety matters. Report any cyberbullying, harassment, or threats you've experienced. 
          All reports are treated confidentially and taken seriously by our trained staff.
        </p>
        
        {/* Emergency Notice */}
        <div className="bg-red-50 border border-red-200 rounded-xl p-6 mb-8">
          <div className="flex items-start space-x-3">
            <AlertTriangle className="h-6 w-6 text-red-600 flex-shrink-0 mt-1" />
            <div>
              <h3 className="text-lg font-semibold text-red-900 mb-2">
                In Immediate Danger?
              </h3>
              <p className="text-red-700 mb-4">
                If you are in immediate physical danger or experiencing urgent threats, 
                contact emergency services immediately. Do not wait to file this report.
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
                  Campus Security: (555) 012-3456
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        <div className="bg-white rounded-xl shadow-lg p-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Incident Details</h2>
          
          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <div>
              <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-2">
                Type of Incident *
              </label>
              <select
                id="category"
                name="category"
                required
                className="w-full px-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                value={formData.category}
                onChange={handleChange}
              >
                <option value="">Select incident type</option>
                {categories.map(cat => (
                  <option key={cat.value} value={cat.value}>{cat.label}</option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="severity" className="block text-sm font-medium text-gray-700 mb-2">
                Severity Level *
              </label>
              <select
                id="severity"
                name="severity"
                required
                className="w-full px-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                value={formData.severity}
                onChange={handleChange}
              >
                <option value="">Select severity</option>
                {severityLevels.map(level => (
                  <option key={level.value} value={level.value} className={level.color}>
                    {level.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="mb-6">
            <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-2">
              Brief Title *
            </label>
            <input
              type="text"
              id="title"
              name="title"
              required
              className="w-full px-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="Provide a brief title for this incident"
              value={formData.title}
              onChange={handleChange}
            />
          </div>

          <div className="mb-6">
            <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
              Detailed Description *
            </label>
            <textarea
              id="description"
              name="description"
              rows={6}
              required
              className="w-full px-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="Please provide as much detail as possible including:
• When did this happen?
• Who was involved?
• What platform or method was used?
• What exactly happened?
• How did it make you feel?
• Any previous incidents with this person?"
              value={formData.description}
              onChange={handleChange}
            />
            <p className="mt-2 text-sm text-gray-500">
              The more details you provide, the better we can help you. Include dates, times, usernames, and specific actions.
            </p>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Evidence (Optional but Recommended)</h2>
          
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
            <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">Upload Screenshots or Files</h3>
            <p className="text-gray-600 mb-4">
              Screenshots, messages, emails, or other evidence can help us better understand and address the situation.
            </p>
            <p className="text-sm text-gray-500 mb-4">
              Supported formats: JPG, PNG, PDF, DOC, TXT (Max 10MB per file)
            </p>
            <button
              type="button"
              className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Choose Files
            </button>
          </div>
          
          <div className="mt-4 bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <p className="text-sm text-yellow-800">
              <strong>Important:</strong> Do not edit or alter screenshots. Original, unmodified evidence is most helpful for investigations.
            </p>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Privacy & Confidentiality</h2>
          
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-6">
            <h3 className="font-semibold text-blue-900 mb-3">Your privacy is protected:</h3>
            <ul className="text-blue-800 space-y-2 text-sm">
              <li>• Your identity will only be shared with authorized personnel who need to know</li>
              <li>• We follow strict confidentiality protocols</li>
              <li>• You will be informed before any information is shared with external parties</li>
              <li>• Your report is stored securely and access is logged</li>
              <li>• You can request updates on your case at any time</li>
            </ul>
          </div>
          
          <div className="flex items-start space-x-3">
            <input
              type="checkbox"
              id="consent"
              required
              className="mt-1.5 h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
            />
            <label htmlFor="consent" className="text-sm text-gray-700">
              I understand that this report will be reviewed by trained staff and appropriate action will be taken. 
              I consent to the college contacting me for additional information if needed. *
            </label>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4">
          <button
            type="submit"
            disabled={isSubmitting}
            className="flex-1 bg-blue-600 text-white py-4 px-6 rounded-lg font-semibold hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center space-x-2"
          >
            {isSubmitting ? (
              <span>Submitting Report...</span>
            ) : (
              <>
                <Send className="h-5 w-5" />
                <span>Submit Report</span>
              </>
            )}
          </button>
          
          <button
            type="button"
            className="sm:w-auto w-full border-2 border-gray-300 text-gray-700 py-4 px-6 rounded-lg font-semibold hover:bg-gray-50 transition-colors"
            onClick={() => {
              if (window.confirm('Are you sure you want to clear the form? All entered data will be lost.')) {
                setFormData({
                  title: '',
                  description: '',
                  category: '',
                  severity: '',
                  attachments: []
                });
              }
            }}
          >
            Clear Form
          </button>
        </div>
      </form>
    </div>
  );
};

export default Report;