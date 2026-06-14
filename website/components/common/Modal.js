/**
 * Modal Component
 */

import { useState } from 'react';

export default function Modal({
  isOpen,
  onClose,
  title,
  children,
  actions = [],
  ...props
}) {
  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(0, 0, 0, 0.5)',
          zIndex: 999,
        }}
        onClick={onClose}
      />
      
      {/* Modal */}
      <div
        style={{
          position: 'fixed',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          background: 'var(--bg-primary)',
          border: '1px solid var(--border)',
          borderRadius: '8px',
          padding: '24px',
          maxWidth: '500px',
          width: '90%',
          maxHeight: '90vh',
          overflowY: 'auto',
          zIndex: 1000,
        }}
        {...props}
      >
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
          <h2 style={{ margin: 0, fontSize: '20px', fontFamily: 'var(--font-serif)', color: 'var(--text-primary)' }}>
            {title}
          </h2>
          <button
            onClick={onClose}
            style={{
              background: 'none',
              border: 'none',
              fontSize: '24px',
              cursor: 'pointer',
              color: 'var(--text-secondary)',
              padding: 0,
            }}
          >
            ✕
          </button>
        </div>

        {/* Content */}
        <div style={{ marginBottom: '24px', color: 'var(--text-secondary)' }}>
          {children}
        </div>

        {/* Actions */}
        {actions.length > 0 && (
          <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
            {actions.map((action, idx) => (
              <button
                key={idx}
                onClick={action.onClick}
                style={{
                  padding: '8px 16px',
                  background: action.variant === 'primary' ? 'var(--accent)' : 'transparent',
                  color: action.variant === 'primary' ? 'white' : 'var(--text-primary)',
                  border: `1px solid ${action.variant === 'primary' ? 'var(--accent)' : 'var(--border)'}`,
                  borderRadius: '4px',
                  cursor: 'pointer',
                  fontSize: '14px',
                }}
              >
                {action.label}
              </button>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
