import '@testing-library/jest-dom';
import { render, screen, waitFor } from '@testing-library/react';
import PropertyPage from '../page';
import { getPropertyById } from '@/lib/api';
import { mockProperties } from '@/__mocks__/properties';

// API mock
jest.mock('@/lib/api');

// Mock PropertyDetails component to isolate page logic
jest.mock('@/components/PropertyDetails', () => {
    return function DummyPropertyDetails({ property }: { property: any }) {
        return <div data-testid="property-details-mock">{property.name}</div>;
    };
});

const mockedGetPropertyById = getPropertyById as jest.Mock;

describe('PropertyPage', () => {
    beforeEach(() => {
        mockedGetPropertyById.mockClear();
    });

    it('renders property details when a property is found', async () => {
        const property = mockProperties[0];
        mockedGetPropertyById.mockResolvedValue(property);

        const PageComponent = await PropertyPage({ params: { id: property.id } });
        render(PageComponent);

        await waitFor(() => {
            const detailsMock = screen.getByTestId('property-details-mock');
            expect(detailsMock).toBeInTheDocument();
            expect(detailsMock).toHaveTextContent(property.name);
        });
    });

    it('renders "Property not found" message when no property is found', async () => {
        mockedGetPropertyById.mockResolvedValue(null);

        const PageComponent = await PropertyPage({ params: { id: 'non-existent-id' } });
        render(PageComponent);

        await waitFor(() => {
            expect(screen.getByText('Property not found')).toBeInTheDocument();
        });
    });
});
