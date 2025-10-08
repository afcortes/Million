import { getProperties } from '@/services/propertyService';
import { PropertyCard } from './PropertyCard';

export async function PropertyList() {
  try {
    const properties = await getProperties();

    if (!properties || properties.length === 0) {
      return <p className="text-center text-gray-500">No properties found.</p>;
    }

    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {properties.map((property) => (
          <PropertyCard key={property.id} property={property} />
        ))}
      </div>
    );
  } catch (error) {
    console.error('Failed to load properties:', error);
    return <p className="text-center text-red-500">Failed to load properties. Please try again later.</p>;
  }
}
