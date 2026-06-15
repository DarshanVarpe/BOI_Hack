// frontend/src/components/modals/SarModal.jsx
import React, { useState } from 'react';
import { createPortal } from 'react-dom';

export default function SarModal({ open, onClose, tx }) {
  const [submitting, setSubmitting] = useState(false);

  if (!open || !tx) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setSubmitting(false);
      onClose();
      // In a real app we'd trigger a toast here, but we'll keep it simple for the modal component
      alert('SAR successfully submitted to FIU-IND Portal.');
    }, 1500);
  };

  const modalContent = (
    <div className="modal-overlay" style={{ zIndex: 9999, display: 'flex', justifyContent: 'center', alignItems: 'center', background: 'rgba(0,0,0,0.6)' }} onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal-box" style={{ width: '600px', maxWidth: '90vw', maxHeight: '90vh', overflowY: 'auto', background: '#fff', borderRadius: '8px', boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1)' }}>
        
        {/* Header */}
        <div style={{ background: '#0f172a', color: 'white', padding: '16px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTopLeftRadius: '8px', borderTopRightRadius: '8px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span style={{ fontSize: '20px' }}>🏛️</span>
            <div>
              <div style={{ fontSize: '14px', fontWeight: 600 }}>Suspicious Activity Report (SAR)</div>
              <div style={{ fontSize: '11px', color: '#cbd5e1' }}>FIU-IND Regulatory Compliance Form</div>
            </div>
          </div>
          <button onClick={onClose} style={{ background: 'transparent', border: 'none', color: '#94a3b8', fontSize: '18px', cursor: 'pointer' }}>✕</button>
        </div>

        {/* Body */}
        <div style={{ padding: '24px' }}>
          <form onSubmit={handleSubmit}>
            
            {/* Section: Transaction Details */}
            <div style={{ marginBottom: '20px' }}>
              <div style={{ fontSize: '12px', fontWeight: 600, color: '#475569', borderBottom: '1px solid #e2e8f0', paddingBottom: '4px', marginBottom: '12px', textTransform: 'uppercase' }}>1. Transaction Details</div>
              
              <div style={{ display: 'flex', gap: '16px', marginBottom: '12px' }}>
                <div style={{ flex: 1 }}>
                  <label style={{ display: 'block', fontSize: '11px', color: '#64748b', marginBottom: '4px' }}>Reference Number</label>
                  <input type="text" readOnly value={tx.transaction_ref} style={{ width: '100%', padding: '8px', fontSize: '12px', background: '#f1f5f9', border: '1px solid #cbd5e1', borderRadius: '4px' }} />
                </div>
                <div style={{ flex: 1 }}>
                  <label style={{ display: 'block', fontSize: '11px', color: '#64748b', marginBottom: '4px' }}>Detection Date</label>
                  <input type="text" readOnly value={new Date().toLocaleDateString()} style={{ width: '100%', padding: '8px', fontSize: '12px', background: '#f1f5f9', border: '1px solid #cbd5e1', borderRadius: '4px' }} />
                </div>
              </div>

              <div style={{ display: 'flex', gap: '16px' }}>
                <div style={{ flex: 1 }}>
                  <label style={{ display: 'block', fontSize: '11px', color: '#64748b', marginBottom: '4px' }}>Amount (USD)</label>
                  <input type="text" readOnly value={`$${parseFloat(tx.amount).toLocaleString()}`} style={{ width: '100%', padding: '8px', fontSize: '12px', background: '#f1f5f9', border: '1px solid #cbd5e1', borderRadius: '4px' }} />
                </div>
                <div style={{ flex: 1 }}>
                  <label style={{ display: 'block', fontSize: '11px', color: '#64748b', marginBottom: '4px' }}>Target Account / Merchant</label>
                  <input type="text" readOnly value={tx.merchant || 'Unknown Entity'} style={{ width: '100%', padding: '8px', fontSize: '12px', background: '#f1f5f9', border: '1px solid #cbd5e1', borderRadius: '4px' }} />
                </div>
              </div>
            </div>

            {/* Section: ML Detection Metrics */}
            <div style={{ marginBottom: '20px' }}>
              <div style={{ fontSize: '12px', fontWeight: 600, color: '#475569', borderBottom: '1px solid #e2e8f0', paddingBottom: '4px', marginBottom: '12px', textTransform: 'uppercase' }}>2. Fraud Detection Metrics</div>
              
              <div style={{ display: 'flex', gap: '16px' }}>
                <div style={{ flex: 1 }}>
                  <label style={{ display: 'block', fontSize: '11px', color: '#64748b', marginBottom: '4px' }}>Ensemble Risk Score (0-1)</label>
                  <input type="text" readOnly value={tx.ensemble_score} style={{ width: '100%', padding: '8px', fontSize: '12px', background: '#f1f5f9', border: '1px solid #cbd5e1', borderRadius: '4px', color: parseFloat(tx.ensemble_score) > 0.8 ? '#dc2626' : '#d97706', fontWeight: 600 }} />
                </div>
                <div style={{ flex: 1 }}>
                  <label style={{ display: 'block', fontSize: '11px', color: '#64748b', marginBottom: '4px' }}>Primary Anomaly Engine</label>
                  <input type="text" readOnly value={tx.model_source === 'ensemble' ? 'XGBoost + IF Fusion' : tx.model_source} style={{ width: '100%', padding: '8px', fontSize: '12px', background: '#f1f5f9', border: '1px solid #cbd5e1', borderRadius: '4px' }} />
                </div>
              </div>
            </div>

            {/* Section: Narrative */}
            <div style={{ marginBottom: '24px' }}>
              <div style={{ fontSize: '12px', fontWeight: 600, color: '#475569', borderBottom: '1px solid #e2e8f0', paddingBottom: '4px', marginBottom: '12px', textTransform: 'uppercase' }}>3. Suspicion Narrative</div>
              <label style={{ display: 'block', fontSize: '11px', color: '#64748b', marginBottom: '4px' }}>Auto-Generated Explanation</label>
              <textarea 
                readOnly 
                value={tx.ai_explanation || "No explanation available. High risk threshold breached by ML ensemble."} 
                style={{ width: '100%', height: '80px', padding: '10px', fontSize: '12px', background: '#f1f5f9', border: '1px solid #cbd5e1', borderRadius: '4px', resize: 'vertical', lineHeight: '1.4' }} 
              />
            </div>

            {/* Footer / Actions */}
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', borderTop: '1px solid #e2e8f0', paddingTop: '16px' }}>
              <button type="button" onClick={onClose} style={{ padding: '8px 16px', background: 'white', border: '1px solid #cbd5e1', borderRadius: '4px', fontSize: '12px', fontWeight: 500, color: '#475569', cursor: 'pointer' }}>Cancel</button>
              <button type="submit" disabled={submitting} style={{ padding: '8px 16px', background: '#0f172a', border: 'none', borderRadius: '4px', fontSize: '12px', fontWeight: 500, color: 'white', cursor: submitting ? 'not-allowed' : 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}>
                {submitting ? 'Submitting...' : 'Submit to FIU-IND'}
              </button>
            </div>

          </form>
        </div>
      </div>
    </div>
  );

  return createPortal(modalContent, document.body);
}
