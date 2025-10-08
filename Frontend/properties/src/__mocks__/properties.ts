import { Property } from '@/types/property';

export const mockProperties: Property[] = [
    {
        id: '1',
        name: 'Modern Apartment',
        address: '123 Main St',
        price: '500000',
        year: '2020',
        images: [{ id: 'img1', url: 'https://via.placeholder.com/400x300', enabled: true }],
        owner: { id: 'owner1', name: 'John Doe', address: '456 Oak Ave', birthday: new Date('1980-01-01').toISOString(), photo: 'https://via.placeholder.com/150' },
        traces: []
    },
    {
        id: '2',
        name: 'Cozy House',
        address: '456 Oak Ave',
        price: '750000',
        year: '2018',
        images: [{ id: 'img2', url: 'https://via.placeholder.com/400x300', enabled: true }],
        owner: { id: 'owner2', name: 'Jane Smith', address: '789 Pine St', birthday: new Date('1985-05-05').toISOString(), photo: 'https://via.placeholder.com/150' },
        traces: []
    },
];
