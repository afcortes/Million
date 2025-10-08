import '@testing-library/jest-dom';
import { render, screen } from '@testing-library/react';
import PropertyDetails from '../PropertyDetails';
import { mockProperties } from '@/__mocks__/properties';

// Mock de next/image
jest.mock('next/image', () => {
    return ({ src, alt }: { src: string, alt: string }) => {
        return <img src={src} alt={alt} />;
    };
});

const singleProperty = mockProperties[0];

describe('PropertyDetails', () => {
    it('renders property details correctly', () => {
        render(<PropertyDetails property={singleProperty} />);

        // Check for property name, address, and price
        expect(screen.getByRole('heading', { name: /Modern Apartment/i })).toBeInTheDocument();
        expect(screen.getByText('123 Main St')).toBeInTheDocument();
        expect(screen.getByText('$500,000')).toBeInTheDocument();
        // Check for the text "Year:" and "2020" inside the same parent element
        const yearElement = screen.getByText(/Year:/i);
        expect(yearElement).toBeInTheDocument();
        expect(yearElement.parentElement).toHaveTextContent('2020');
    });

    it('renders owner details correctly', () => {
        render(<PropertyDetails property={singleProperty} />);

        // Check for owner information
        expect(screen.getByText('Owner Information')).toBeInTheDocument();
        expect(screen.getByText('John Doe')).toBeInTheDocument();
        expect(screen.getByText('456 Oak Ave')).toBeInTheDocument();
    });

    it('renders the main image', () => {
        render(<PropertyDetails property={singleProperty} />);

        const mainImage = screen.getByRole('img', { name: /Modern Apartment/i });
        expect(mainImage).toBeInTheDocument();
        
        // Add a check to ensure images exist and are not empty
        expect(singleProperty.images).not.toBeNull();
        if (singleProperty.images && singleProperty.images.length > 0) {
            expect(mainImage).toHaveAttribute('src', singleProperty.images[0].url);
        } else {
            // This test should fail if the mock data doesn't have an image
            throw new Error('Mock property is missing images for this test');
        }
    });
});
