import { getProperties, getPropertyById } from '../api';
import { Property } from '@/types/property';

// Mock property data for API tests
const mockProperties: Property[] = [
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
];

const unmockedFetch = global.fetch;

// Mock global fetch before all tests
beforeAll(() => {
    global.fetch = jest.fn();
});
// Clear fetch mock before each test
beforeEach(() => {
    (global.fetch as jest.Mock).mockClear();
});

// Restore original fetch after all tests
afterAll(() => {
    global.fetch = unmockedFetch;
});

/**
 * Test suite for API functions (getProperties, getPropertyById)
 */
describe('API functions', () => {
    
    
    describe('getProperties', () => {
    
        it('should return properties on successful fetch', async () => {
            (global.fetch as jest.Mock).mockResolvedValue({
                ok: true,
                json: () => Promise.resolve(mockProperties),
            });

            const properties = await getProperties();
            expect(properties).toEqual(mockProperties);
            expect(global.fetch).toHaveBeenCalledWith(expect.stringContaining('/properties'), expect.any(Object));
        });


        it('should throw an error on failed fetch', async () => {
            const consoleErrorSpy = jest.spyOn(console, 'error').mockImplementation(() => {});
            (global.fetch as jest.Mock).mockRejectedValue(new Error('API Error'));
            await expect(getProperties()).rejects.toThrow('API Error');
            consoleErrorSpy.mockRestore();
        });

        it('returns properties on success', async () => {
            (global.fetch as jest.Mock).mockResolvedValue({
                ok: true,
                json: async () => [{ id: '1', name: 'Test Property' }],
            });
            const result = await getProperties('');
            expect(result).toEqual([{ id: '1', name: 'Test Property' }]);
        });

        it('throws error on network failure', async () => {
            (global.fetch as jest.Mock).mockRejectedValue(new Error('Network error'));
            await expect(getProperties('')).rejects.toThrow('Network error');
        });
    });


    describe('getPropertyById', () => {
        const propertyId = '1';

        it('should return a property on successful fetch', async () => {
            (global.fetch as jest.Mock).mockResolvedValue({
                ok: true,
                json: () => Promise.resolve(mockProperties[0]),
            });

            const property = await getPropertyById(propertyId);
            expect(property).toEqual(mockProperties[0]);
            expect(global.fetch).toHaveBeenCalledWith(expect.stringContaining(`/properties/${propertyId}`), expect.any(Object));
        });

        it('should throw an error on failed fetch', async () => {
            const consoleErrorSpy = jest.spyOn(console, 'error').mockImplementation(() => {});
            (global.fetch as jest.Mock).mockRejectedValue(new Error('API Error'));
            await expect(getPropertyById(propertyId)).rejects.toThrow('API Error');
            consoleErrorSpy.mockRestore();
        });

        it('should throw an error if response is not ok', async () => {
            const consoleErrorSpy = jest.spyOn(console, 'error').mockImplementation(() => {});
            (global.fetch as jest.Mock).mockResolvedValue({
                ok: false,
                status: 404,
                statusText: 'Not Found'
            });
            await expect(getPropertyById(propertyId)).rejects.toThrow('Failed to fetch data from the API');
            consoleErrorSpy.mockRestore();
        });
    });
});
