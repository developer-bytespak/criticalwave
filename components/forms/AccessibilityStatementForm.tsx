'use client';

import { useState } from 'react';

interface AccessibilityFormData {
  name: string;
  email: string;
  phone: string;
  issueType: string;
  description: string;
  pageUrl: string;
  assistiveTechnology: string;
}

export default function AccessibilityStatementForm() {
  const [formData, setFormData] = useState<AccessibilityFormData>({
    name: '',
    email: '',
    phone: '',
    issueType: '',
    description: '',
    pageUrl: '',
    assistiveTechnology: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Form submission logic will be implemented here
    console.log('Accessibility form submitted:', formData);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    setIsSubmitting(false);
    alert('Thank you for your feedback. We will review your accessibility concern and respond within 2 business days.');
    
    // Reset form
    setFormData({
      name: '',
      email: '',
      phone: '',
      issueType: '',
      description: '',
      pageUrl: '',
      assistiveTechnology: ''
    });
  };

  return (
    <div className="accessibility-form-container">
      <h2>Report an Accessibility Issue</h2>
      <p>
        We are committed to ensuring our website is accessible to all users. If you encounter 
        any accessibility barriers, please let us know using the form below.
      </p>
      
      <form onSubmit={handleSubmit} className="accessibility-form">
        <div className="form-group">
          <label htmlFor="name">Full Name *</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleInputChange}
            required
            aria-describedby="name-help"
          />
          <small id="name-help">Your name is required for follow-up communication</small>
        </div>

        <div className="form-group">
          <label htmlFor="email">Email Address *</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleInputChange}
            required
            aria-describedby="email-help"
          />
          <small id="email-help">We'll use this to respond to your concern</small>
        </div>

        <div className="form-group">
          <label htmlFor="phone">Phone Number</label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={handleInputChange}
            aria-describedby="phone-help"
          />
          <small id="phone-help">Optional - for urgent accessibility issues</small>
        </div>

        <div className="form-group">
          <label htmlFor="issueType">Type of Accessibility Issue *</label>
          <select
            id="issueType"
            name="issueType"
            value={formData.issueType}
            onChange={handleInputChange}
            required
            aria-describedby="issueType-help"
          >
            <option value="">Select an issue type</option>
            <option value="visual">Visual (color contrast, text size, images)</option>
            <option value="motor">Motor (keyboard navigation, click targets)</option>
            <option value="cognitive">Cognitive (content clarity, navigation)</option>
            <option value="auditory">Auditory (audio content, captions)</option>
            <option value="other">Other</option>
          </select>
          <small id="issueType-help">Help us categorize your accessibility concern</small>
        </div>

        <div className="form-group">
          <label htmlFor="pageUrl">Page URL (if applicable)</label>
          <input
            type="url"
            id="pageUrl"
            name="pageUrl"
            value={formData.pageUrl}
            onChange={handleInputChange}
            placeholder="https://example.com/page"
            aria-describedby="pageUrl-help"
          />
          <small id="pageUrl-help">The specific page where you encountered the issue</small>
        </div>

        <div className="form-group">
          <label htmlFor="assistiveTechnology">Assistive Technology Used</label>
          <input
            type="text"
            id="assistiveTechnology"
            name="assistiveTechnology"
            value={formData.assistiveTechnology}
            onChange={handleInputChange}
            placeholder="e.g., Screen reader, Voice control, etc."
            aria-describedby="assistiveTechnology-help"
          />
          <small id="assistiveTechnology-help">What assistive technology were you using?</small>
        </div>

        <div className="form-group">
          <label htmlFor="description">Description of the Issue *</label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleInputChange}
            required
            rows={5}
            placeholder="Please describe the accessibility barrier you encountered in detail..."
            aria-describedby="description-help"
          />
          <small id="description-help">
            Be as specific as possible. Include steps to reproduce the issue if applicable.
          </small>
        </div>

        <button 
          type="submit" 
          disabled={isSubmitting}
          className="submit-button"
          aria-describedby="submit-help"
        >
          {isSubmitting ? 'Submitting...' : 'Submit Accessibility Report'}
        </button>
        <small id="submit-help">
          We will review your report and respond within 2 business days.
        </small>
      </form>
    </div>
  );
}
