
import { useState } from 'react';
import { getProperties } from '@/lib/api';
import PropertyCarousel from '@/components/features/home/PropertyCarousel';
import { Property } from '@/types/property';

export default function PropertiesPage() {
  const [filters, setFilters] = useState({ name: '', address: '', minPrice: '', maxPrice: '' });
  const [properties, setProperties] = useState<Property[]>([]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const handleFilter = async () => {
    const params = new URLSearchParams();
    if (filters.name) params.append('name', filters.name);
    if (filters.address) params.append('address', filters.address);
    if (filters.minPrice) params.append('minPrice', filters.minPrice);
    if (filters.maxPrice) params.append('maxPrice', filters.maxPrice);
    const filtered = await getProperties(params.toString());
    setProperties(filtered);
  };

  return (
    <main>
      <div className="container mx-auto px-4 py-6">
        <h1 className="text-2xl font-bold mb-4">Filtrar propiedades</h1>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <input name="name" value={filters.name} onChange={handleChange} placeholder="Nombre" className="border p-2 rounded" />
          <input name="address" value={filters.address} onChange={handleChange} placeholder="Dirección" className="border p-2 rounded" />
          <input name="minPrice" value={filters.minPrice} onChange={handleChange} placeholder="Precio mínimo" className="border p-2 rounded" />
          <input name="maxPrice" value={filters.maxPrice} onChange={handleChange} placeholder="Precio máximo" className="border p-2 rounded" />
        </div>
        <button onClick={handleFilter} className="bg-blue-600 text-white px-4 py-2 rounded">Filtrar</button>
      </div>
      <PropertyCarousel properties={properties} />
    </main>
  );
}
