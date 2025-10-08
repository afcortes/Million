"use client";
export const dynamic = 'force-dynamic';
import { useState, useEffect } from 'react';
import ToastProvider from '@/components/ToastProvider';
import { toast } from 'react-hot-toast';
import { getProperties } from '@/lib/api';
import Banner from '@/components/features/home/Banner';
import PropertyCarousel from '@/components/features/home/PropertyCarousel';
import PropertyFilters from '@/components/features/home/PropertyFilters';
import { Property } from '@/types/property';

function Home() {
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchAllProperties = async () => {
      setLoading(true);
      try {
        const result = await getProperties("");
        setProperties(result || []);
      } catch (err) {
        toast.error("Error fetching properties.");
        setProperties([]);
      }
      setLoading(false);
    };
    fetchAllProperties();
  }, []);

  const handleFiltersSubmit = async (values: { name: string; address: string; minPrice: string; maxPrice: string }) => {
    setLoading(true);
    const params = [];
    if (values.name) params.push(`name=${encodeURIComponent(values.name)}`);
    if (values.address) params.push(`address=${encodeURIComponent(values.address)}`);
    if (values.minPrice) params.push(`minPrice=${encodeURIComponent(values.minPrice)}`);
    if (values.maxPrice) params.push(`maxPrice=${encodeURIComponent(values.maxPrice)}`);
    const query = params.join('&');
    try {
      const result = await getProperties(query);
      setProperties(result || []);
    } catch (err) {
      toast.error("An error occurred while getting properties.");
      setProperties([]);
    }
    setLoading(false);
  };

  return (
    <>
      <ToastProvider />
      <main className="bg-gray-100 flex flex-col">
        <Banner />
        <div className='min-h-screen'>
          <div className="container mx-auto px-4 mt-8">
            <h2 className="text-2xl md:text-3xl font-bold text-left mb-6 md:mb-8 text-black">Properties</h2>
          </div>
          <div className="container mx-auto px-4">
            <PropertyFilters onSubmit={handleFiltersSubmit} />
          </div>
          <div className="flex-1 flex flex-col">
            {loading ? (
              <div className="text-center p-8">Cargando propiedades...</div>
            ) : (
              <PropertyCarousel properties={properties} />
            )}
          </div>
        </div>
      </main>
    </>
  );
}
export default Home;

