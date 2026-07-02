'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { mockDoctors } from '@/lib/doctors';

export default function DoctorDropdown() {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // بستن منو با کلیک خارج از آن
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="relative inline-block text-right" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-1 text-gray-700 hover:text-blue-600 transition-colors duration-300 font-medium"
      >
        لیست پزشکان
        <svg
          className={`w-4 h-4 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {/* لیست کشویی */}
      {isOpen && (
        <div className="absolute right-0 mt-2 w-72 bg-white rounded-lg shadow-xl border border-gray-100 z-50 py-2">
          {mockDoctors.map((doctor) => (
            <Link
              key={doctor.id}
              href={`/doctor/${doctor.id}`}
              onClick={() => setIsOpen(false)} // بستن منو بعد از کلیک
              className="block px-4 py-3 hover:bg-blue-50 transition-colors border-b border-gray-50 last:border-0"
            >
              <div className="text-sm font-semibold text-gray-800">{doctor.name}</div>
              <div className="text-xs text-gray-500 mt-1">{doctor.specialty}</div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
