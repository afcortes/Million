
"use client";

import React from 'react';
import { Property } from '@/types/property';
import PropertyCard from './PropertyCard';

interface PropertyCarouselProps {
  properties: Property[];
}

const PropertyCarousel: React.FC<PropertyCarouselProps> = ({ properties }) => {
  if (!properties || properties.length === 0) {
    return (
        <div className="bg-gray-100 flex flex-col justify-center snap-start">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-left mb-8 text-black">Properties</h2>
          <p className="text-center text-gray-500">No properties found.</p>
        </div>
      </div>
    );
  }

  return (
      <div className="bg-gray-100 flex flex-col justify-center snap-start">
      <div className="container mx-auto px-2 md:px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 h-full">
          {properties.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default PropertyCarousel;
