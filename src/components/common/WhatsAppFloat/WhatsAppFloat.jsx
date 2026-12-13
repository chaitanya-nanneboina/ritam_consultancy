import React from 'react';
import { WhatsAppIcon } from '../../../assets/icons/Icons';
import { getWhatsAppUri } from '../../../utils/formatting';

export default function WhatsAppFloat({
  phone = '7671980580',
  message = 'Hi Ritam Consultancy, I would like guidance for B.Tech Admissions.',
}) {
  const whatsappUrl = getWhatsAppUri(phone, message);

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-float-btn hover-lift"
      aria-label="Chat with Ritam Counselor on WhatsApp"
      style={styles.container}
    >
      <style>{`
        @media (max-width: 768px) {
          .whatsapp-float-btn {
            bottom: 20px !important;
            right: 20px !important;
            width: 52px !important;
            height: 52px !important;
          }
          .whatsapp-float-circle {
            width: 52px !important;
            height: 52px !important;
          }
        }
        @media (max-width: 480px) {
          .whatsapp-float-btn {
            bottom: 16px !important;
            right: 16px !important;
            width: 50px !important;
            height: 50px !important;
          }
          .whatsapp-float-circle {
            width: 50px !important;
            height: 50px !important;
          }
        }
      `}</style>
      <div style={styles.iconCircle} className="whatsapp-float-circle">
        <WhatsAppIcon size={28} color="#FFFFFF" />
      </div>
    </a>
  );
}

const styles = {
  container: {
    position: 'fixed',
    bottom: '28px',
    right: '28px',
    zIndex: 9999,
    width: '56px',
    height: '56px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#25D366',
    padding: 0,
    borderRadius: '50%',
    boxShadow: '0 8px 24px rgba(37, 211, 102, 0.45)',
    border: 'none',
    cursor: 'pointer',
    textDecoration: 'none',
    transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
  },
  iconCircle: {
    width: '56px',
    height: '56px',
    borderRadius: '50%',
    backgroundColor: '#25D366',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: '#FFFFFF',
    animation: 'pulseGlow 2.5s infinite',
    flexShrink: 0,
  },
};

