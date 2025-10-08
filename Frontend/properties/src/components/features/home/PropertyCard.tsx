import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Property } from '@/types/property';

interface PropertyCardProps {
  property: Property;
}

const PropertyCard: React.FC<PropertyCardProps> = ({ property }) => (
    <Link href={`/properties/${property.id}`} passHref>
    <div className="bg-white rounded-lg shadow-lg overflow-hidden cursor-pointer flex flex-col h-full">
        <div className="relative h-48 md:h-56 lg:h-64 w-full">
            <Image
            src={property.images?.[0]?.url ?? 'https://via.placeholder.com/400x300'}
            alt={`Image of ${property.name}`}
            fill
            className="object-cover"
            onError={(e) => {
                e.currentTarget.src = 'https://via.placeholder.com/400x300';
            }}
            />
        </div>
        <div className="p-3 md:p-4 lg:p-6 flex flex-col flex-1">
            <h3 className="text-lg md:text-xl font-bold mb-2 text-black">{property.name}</h3>
            <p className="text-black mb-2 text-sm md:text-base break-words whitespace-pre-line">{property.address}</p>
            <div className="flex-1" />
            <div className="flex justify-between items-end w-full">
            <p className="text-xl md:text-2xl font-bold text-black">${new Intl.NumberFormat().format(Number(property.price))}</p>
            <span className="text-xs md:text-sm text-black">{property.year}</span>
            </div>
        </div>
    </div>
    </Link>
);

export default PropertyCard;
