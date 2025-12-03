'use client';

import { useState, FormEvent } from 'react';

interface FormData {
  name: string;
  phone: string;
  address: string;
  pregnancyDetails: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  address?: string;
  pregnancyDetails?: string;
}

export default function HelpForm() {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    phone: '',
    address: '',
    pregnancyDetails: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    // Name validation
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    } else if (formData.name.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters';
    }

    // Phone validation (Indian format)
    const phoneRegex = /^[6-9]\d{9}$/;
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!phoneRegex.test(formData.phone.replace(/\s/g, ''))) {
      newErrors.phone = 'Please enter a valid 10-digit Indian mobile number';
    }

    // Address validation
    if (!formData.address.trim()) {
      newErrors.address = 'Address is required';
    } else if (formData.address.trim().length < 10) {
      newErrors.address = 'Please provide a complete address';
    }

    // Pregnancy details validation
    if (!formData.pregnancyDetails.trim()) {
      newErrors.pregnancyDetails = 'Pregnancy details are required';
    } else if (formData.pregnancyDetails.trim().length < 10) {
      newErrors.pregnancyDetails = 'Please provide more details';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      // Simulate API call - replace with actual endpoint
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      console.log('Form submitted:', formData);
      
      setSubmitStatus('success');
      
      // Reset form after successful submission
      setTimeout(() => {
        setFormData({
          name: '',
          phone: '',
          address: '',
          pregnancyDetails: '',
        });
        setSubmitStatus('idle');
      }, 3000);
      
    } catch (error) {
      console.error('Submission error:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (field: keyof FormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <div className="help-form-container">
      <form onSubmit={handleSubmit} className="help-form" noValidate>
        <div className="form-group">
          <label htmlFor="name" className="form-label">
            Full Name <span className="required">*</span>
          </label>
          <input
            type="text"
            id="name"
            className={`input ${errors.name ? 'input-error' : ''}`}
            value={formData.name}
            onChange={(e) => handleChange('name', e.target.value)}
            placeholder="Enter your full name"
            disabled={isSubmitting}
          />
          {errors.name && <span className="error-message">{errors.name}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="phone" className="form-label">
            Phone Number <span className="required">*</span>
          </label>
          <input
            type="tel"
            id="phone"
            className={`input ${errors.phone ? 'input-error' : ''}`}
            value={formData.phone}
            onChange={(e) => handleChange('phone', e.target.value.replace(/\D/g, '').slice(0, 10))}
            placeholder="10-digit mobile number"
            disabled={isSubmitting}
          />
          {errors.phone && <span className="error-message">{errors.phone}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="address" className="form-label">
            Address <span className="required">*</span>
          </label>
          <textarea
            id="address"
            className={`textarea ${errors.address ? 'input-error' : ''}`}
            value={formData.address}
            onChange={(e) => handleChange('address', e.target.value)}
            placeholder="Enter your complete address with city and state"
            rows={3}
            disabled={isSubmitting}
          />
          {errors.address && <span className="error-message">{errors.address}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="pregnancyDetails" className="form-label">
            Pregnancy Details <span className="required">*</span>
          </label>
          <textarea
            id="pregnancyDetails"
            className={`textarea ${errors.pregnancyDetails ? 'input-error' : ''}`}
            value={formData.pregnancyDetails}
            onChange={(e) => handleChange('pregnancyDetails', e.target.value)}
            placeholder="Please share details like weeks pregnant, expected due date, any complications, etc."
            rows={4}
            disabled={isSubmitting}
          />
          {errors.pregnancyDetails && <span className="error-message">{errors.pregnancyDetails}</span>}
        </div>

        <button
          type="submit"
          className="btn btn-primary submit-btn"
          disabled={isSubmitting}
        >
          {isSubmitting ? (
            <>
              <span className="spinner"></span>
              Submitting...
            </>
          ) : (
            'Request Help'
          )}
        </button>

        {submitStatus === 'success' && (
          <div className="status-message success-message animate-fade-in">
            ✓ Your request has been submitted successfully! We will contact you soon.
          </div>
        )}

        {submitStatus === 'error' && (
          <div className="status-message error-message-box animate-fade-in">
            ✗ Something went wrong. Please try again or contact us directly.
          </div>
        )}
      </form>

      <style jsx>{`
        .help-form-container {
          width: 100%;
          max-width: 600px;
          margin: 0 auto;
        }

        .help-form {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .form-group {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .form-label {
          font-size: 0.95rem;
          font-weight: 600;
          color: var(--foreground);
        }

        .required {
          color: #ef4444;
        }

        .input-error {
          border-color: #ef4444 !important;
        }

        .input-error:focus {
          box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.1) !important;
        }

        .error-message {
          font-size: 0.875rem;
          color: #ef4444;
          margin-top: -0.25rem;
        }

        .submit-btn {
          margin-top: 1rem;
          width: 100%;
          font-size: 1.125rem;
          padding: 1rem 2rem;
          position: relative;
        }

        .submit-btn:disabled {
          opacity: 0.7;
          cursor: not-allowed;
        }

        .spinner {
          display: inline-block;
          width: 16px;
          height: 16px;
          border: 2px solid rgba(255, 255, 255, 0.3);
          border-top-color: white;
          border-radius: 50%;
          animation: spin 0.8s linear infinite;
          margin-right: 0.5rem;
        }

        @keyframes spin {
          to {
            transform: rotate(360deg);
          }
        }

        .status-message {
          padding: 1rem;
          border-radius: 0.75rem;
          font-weight: 500;
          text-align: center;
        }

        .success-message {
          background: #d1fae5;
          color: #065f46;
          border: 2px solid #10b981;
        }

        .error-message-box {
          background: #fee2e2;
          color: #991b1b;
          border: 2px solid #ef4444;
        }
      `}</style>
    </div>
  );
}
