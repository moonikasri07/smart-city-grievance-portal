import React, { useState, useRef, useEffect } from 'react';

export default function CustomDropdown({ options, value, onChange, placeholder = "Select option" }) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const selectedLabel = options.find(opt => opt.value === value)?.label || placeholder;

  return (
    <div className="relative w-full" ref={dropdownRef}>
      {/* 
        This button exactly matches the styles of your standard inputs in styles.css:
        border-radius: 22px, padding: 1rem 1rem 1rem 3.6rem, background: rgba(255,255,255,0.08)
      */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        style={{
          width: '100%',
          border: isOpen ? '1px solid rgba(255, 255, 255, 0.34)' : '1px solid rgba(255, 255, 255, 0.18)',
          borderRadius: '22px',
          padding: '1rem 1rem 1rem 3.6rem',
          background: isOpen ? 'rgba(255, 255, 255, 0.14)' : 'rgba(255, 255, 255, 0.08)',
          color: '#f8fafc',
          outline: 'none',
          transition: 'all 0.25s ease',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          boxShadow: isOpen ? '0 0 0 4px rgba(124, 58, 237, 0.14)' : 'none',
          cursor: 'pointer'
        }}
      >
        <span>{selectedLabel}</span>
        <svg 
          width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
          strokeLinecap="round" strokeLinejoin="round"
          style={{ transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.3s' }}
        >
          <path d="m6 9 6 6 6-6"/>
        </svg>
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <div style={{
          position: 'absolute',
          top: '100%',
          left: 0,
          right: 0,
          marginTop: '8px',
          background: '#0b1229', // Matches your body dark background
          border: '1px solid rgba(255, 255, 255, 0.18)',
          borderRadius: '16px',
          boxShadow: '0 16px 40px rgba(0, 0, 0, 0.4)',
          overflow: 'hidden',
          zIndex: 50
        }}>
          <ul style={{ margin: 0, padding: '0.5rem', listStyle: 'none', maxHeight: '250px', overflowY: 'auto' }}>
            {options.map((option) => (
              <li
                key={option.value}
                onClick={() => {
                  onChange(option.value);
                  setIsOpen(false);
                }}
                className="hover:bg-blue-600 hover:text-white transition-colors duration-200"
                style={{
                  padding: '0.75rem 1rem',
                  borderRadius: '12px',
                  cursor: 'pointer',
                  color: value === option.value ? '#ffffff' : 'rgba(255, 255, 255, 0.82)',
                  background: value === option.value ? '#2563eb' : 'transparent',
                  fontWeight: value === option.value ? '600' : '400',
                  display: 'flex',
                  alignItems: 'center',
                  marginBottom: '2px'
                }}
              >
                {option.label}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
