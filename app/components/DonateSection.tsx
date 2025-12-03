'use client';

import { useState } from 'react';
import Image from 'next/image';

export default function DonateSection() {
  const [showQR, setShowQR] = useState(false);

  return (
    <div className="donate-section">
      <div className="donate-content">
        {!showQR ? (
          <div className="donate-cta">
            <div className="donate-icon">💝</div>
            <h3>Support Our Mission</h3>
            <p>
              Your generous donation helps us provide free medical support to more pregnant women across India.
              Every contribution makes a real difference in someone&apos;s life.
            </p>
            <button onClick={() => setShowQR(true)} className="donate-btn">
              <span>Donate Now</span>
              <span className="btn-arrow">→</span>
            </button>
          </div>
        ) : (
          <div className="qr-container">
            <button onClick={() => setShowQR(false)} className="back-btn">
              ← Back
            </button>
            <h3>Scan to Donate</h3>
            <p className="qr-instruction">
              Scan this QR code with any UPI app to make your donation
            </p>
            <div className="qr-image-wrapper">
              <Image
                src="/qr.jpeg"
                alt="Donation QR Code"
                width={300}
                height={300}
                className="qr-image"
                priority
              />
            </div>
            <p className="qr-thanks">
              Thank you for your generous support! 🙏
            </p>
          </div>
        )}
      </div>

      <style jsx>{`
        .donate-section {
          width: 100%;
        }

        .donate-content {
          min-height: 400px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .donate-cta {
          text-align: center;
          max-width: 600px;
          animation: fade-in 0.5s ease-out;
        }

        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .donate-icon {
          font-size: 4rem;
          margin-bottom: 1.5rem;
          animation: float 3s ease-in-out infinite;
        }

        @keyframes float {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-10px);
          }
        }

        .donate-cta h3 {
          font-size: 2rem;
          font-weight: 800;
          color: var(--foreground);
          margin-bottom: 1rem;
          background: linear-gradient(135deg, var(--primary) 0%, #22c55e 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .donate-cta p {
          font-size: 1.125rem;
          color: var(--text-secondary);
          line-height: 1.7;
          margin-bottom: 2rem;
        }

        .donate-btn {
          padding: 1.25rem 3rem;
          background: linear-gradient(135deg, var(--primary) 0%, #22c55e 100%);
          color: white;
          border: none;
          border-radius: 9999px;
          font-size: 1.25rem;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.3s ease;
          display: inline-flex;
          align-items: center;
          gap: 0.75rem;
          box-shadow: 0 10px 30px rgba(16, 185, 129, 0.3);
        }

        .donate-btn:hover {
          transform: translateY(-3px);
          box-shadow: 0 15px 40px rgba(16, 185, 129, 0.4);
        }

        .donate-btn:active {
          transform: translateY(-1px);
        }

        .btn-arrow {
          font-size: 1.5rem;
          transition: transform 0.3s ease;
        }

        .donate-btn:hover .btn-arrow {
          transform: translateX(5px);
        }

        .qr-container {
          text-align: center;
          animation: fade-in 0.5s ease-out;
        }

        .back-btn {
          background: transparent;
          border: 2px solid var(--primary);
          color: var(--primary);
          padding: 0.75rem 1.5rem;
          border-radius: 9999px;
          font-size: 1rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          margin-bottom: 1.5rem;
        }

        .back-btn:hover {
          background: var(--primary);
          color: white;
          transform: translateX(-3px);
        }

        .qr-container h3 {
          font-size: 1.75rem;
          font-weight: 800;
          color: var(--foreground);
          margin-bottom: 0.75rem;
        }

        .qr-instruction {
          font-size: 1rem;
          color: var(--text-secondary);
          margin-bottom: 2rem;
        }

        .qr-image-wrapper {
          display: inline-block;
          padding: 1.5rem;
          background: white;
          border-radius: 1.5rem;
          box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
          margin-bottom: 1.5rem;
          border: 3px solid var(--primary-light);
        }

        .qr-image-wrapper :global(img) {
          border-radius: 0.75rem;
          display: block;
        }

        .qr-thanks {
          font-size: 1.125rem;
          color: var(--text-secondary);
          font-weight: 500;
        }

        @media (max-width: 768px) {
          .donate-content {
            min-height: 350px;
          }

          .donate-icon {
            font-size: 3rem;
          }

          .donate-cta h3 {
            font-size: 1.75rem;
          }

          .donate-cta p {
            font-size: 1rem;
          }

          .donate-btn {
            padding: 1rem 2.5rem;
            font-size: 1.125rem;
          }

          .qr-container h3 {
            font-size: 1.5rem;
          }

          .qr-image-wrapper {
            padding: 1rem;
          }

          .qr-image-wrapper :global(img) {
            width: 250px !important;
            height: 250px !important;
          }
        }

        @media (max-width: 480px) {
          .donate-btn {
            padding: 0.875rem 2rem;
            font-size: 1rem;
          }

          .qr-image-wrapper :global(img) {
            width: 200px !important;
            height: 200px !important;
          }
        }
      `}</style>
    </div>
  );
}
