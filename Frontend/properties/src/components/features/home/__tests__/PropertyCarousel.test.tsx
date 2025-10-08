import '@testing-library/jest-dom';
import { render, screen, waitFor } from '@testing-library/react';
import PropertyCarousel from '../PropertyCarousel';
import { getProperties } from '@/lib/api';
import { mockProperties } from '@/__mocks__/properties';

// Mock de la API
jest.mock('@/lib/api');

// Mock de next/link
jest.mock('next/link', () => {
    return ({ children, href }: { children: React.ReactNode, href: string }) => {
        return <a href={href}>{children}</a>;
    };
});

// Mock de next/image
jest.mock('next/image', () => {
    return ({ src, alt }: { src: string, alt: string }) => {
        return <img src={src} alt={alt} />;
    };
});

const mockedGetProperties = getProperties as jest.Mock;

describe('PropertyCarousel', () => {
    beforeEach(() => {
        mockedGetProperties.mockClear();
    });

    it('renders the correct number of properties', async () => {
        mockedGetProperties.mockResolvedValue(mockProperties);
        
        // Since PropertyCarousel is now a client component fetching its own data,
        // we need to handle the async nature of its rendering.
        // We'll render it inside a test component that awaits the data.
        render(<PropertyCarousel properties={mockProperties} />);

        const propertyNames = await screen.findAllByRole('heading', { level: 3 });
        expect(propertyNames).toHaveLength(mockProperties.length);
    });

    it('renders property details correctly', async () => {
        mockedGetProperties.mockResolvedValue(mockProperties);
        render(<PropertyCarousel properties={mockProperties} />);

        await waitFor(() => {
            expect(screen.getByText('Modern Apartment')).toBeInTheDocument();
            expect(screen.getByText('123 Main St')).toBeInTheDocument();
            expect(screen.getByText('$500,000')).toBeInTheDocument();
            expect(screen.getByText('2020')).toBeInTheDocument();
        });
    });

    it('renders "Properties" heading when no properties', () => {
        mockedGetProperties.mockResolvedValue([]);
        render(<PropertyCarousel properties={[]} />);

        const heading = screen.getByRole('heading', { name: /properties/i });
        expect(heading).toBeInTheDocument();
    });
});
