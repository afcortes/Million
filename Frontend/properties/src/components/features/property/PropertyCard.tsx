import Image from 'next/image';
import { Property } from '@/types';

interface PropertyCardProps {
  property: Property;
}

const noImageUrl = 'https://e7.pngegg.com/pngimages/668/134/png-clipart-northport-computer-icons-house-building-home-angle-building.png';

export function PropertyCard({ property }: PropertyCardProps) {
  const imageUrl = property.images && property.images.length > 0 
    ? property.images[0].url 
    : noImageUrl;

  return (
    <div className="border rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 ease-in-out">
      <div className="relative w-full h-48">
        <Image
          src={imageUrl}
          alt={`Image of ${property.name}`}
          layout="fill"
          objectFit="cover"
          className="bg-gray-200"
        />
      </div>
      <div className="p-4">
        <h3 className="text-lg font-semibold truncate" title={property.name}>
          {property.name}
        </h3>
        <p className="text-sm text-gray-600 mt-1 truncate" title={property.address}>
          {property.address}
        </p>
        <p className="text-xl font-bold text-gray-800 mt-2">
          ${property.price.toLocaleString('en-US')}
        </p>
      </div>
    </div>
  );
}
