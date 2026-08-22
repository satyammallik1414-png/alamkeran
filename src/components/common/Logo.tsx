import React from 'react';
import { Link } from 'react-router-dom';

/**
 * Circular logo badge exactly matching the reference screenshot:
 * - Dark circle background
 * - Gold ring border
 * - Arc text "GUIDANCE · ENERGY · TRANSFORMATION" around top
 * - Portrait photo clipped inside inner circle
 * - "AK" gold monogram badge at bottom of photo
 * - Gold wing ornaments
 * - "AMAL KERAN" serif text in gold
 */
export const Logo: React.FC = () => {
  return (
    <Link to="/" aria-label="Amal Keran — Home" className="block flex-shrink-0">
      <div className="h-14 sm:h-16 md:h-18 flex items-center hover:scale-105 transition-transform duration-300">
        <img
          src="/images/site-logo.png"
          alt="Amal Keran — Guidance · Energy · Transformation"
          className="h-full w-auto object-contain drop-shadow-md rounded-xl"
        />
      </div>
    </Link>
  );
};
