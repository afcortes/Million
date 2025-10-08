// services/propertyService.ts
import { fetchApi } from '@/lib/api';
import { Property } from '@/types/index';

export const getProperties = async (): Promise<Property[]> => {
    return fetchApi('properties');
};

export const getPropertyById = async (id: string): Promise<Property> => {
    return fetchApi(`properties/${id}`);
};
