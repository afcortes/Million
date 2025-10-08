import { getPropertyById } from '@/lib/api';
import PropertyDetails from '@/components/PropertyDetails';

const PropertyPage = async ({ params }: { params: { id: string } }) => {
  const { id } = await params;
  const property = await getPropertyById(id);

  if (!property) {
    return <div>Property not found</div>;
  }

  return <PropertyDetails property={property} />;
};

export default PropertyPage;
