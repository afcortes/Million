import '@testing-library/jest-dom';
import { render, screen, waitFor } from '@testing-library/react';
import Page from '../page';
import { getProperties } from '@/lib/api';
import { mockProperties } from '@/__mocks__/properties';
import * as toastModule from 'react-hot-toast';

// Mock the API module
jest.mock('@/lib/api');

// Mock the Banner component to avoid rendering its real implementation
jest.mock('@/components/features/home/Banner', () => {
  return function DummyBanner() {
    return <div data-testid="banner-mock"></div>;
  }
});

// Cast getProperties to a Jest mock for easier usage
const mockedGetProperties = getProperties as jest.Mock;

describe('Page', () => {
  beforeEach(() => {
    // Clear previous mock calls and set up toast error mock
    mockedGetProperties.mockClear();
    jest.spyOn(toastModule.toast, 'error').mockImplementation(jest.fn());
  });

  it('renders properties after fetching', async () => {
    mockedGetProperties.mockResolvedValue(mockProperties);
    render(<Page />);

    await waitFor(() => {
      expect(screen.getByText('Modern Apartment')).toBeInTheDocument();
      expect(screen.getByText('Cozy House')).toBeInTheDocument();
    });
  });

  it('renders a message when no properties are found', async () => {
    mockedGetProperties.mockResolvedValue([]);
    render(<Page />);

    await waitFor(() => {
      expect(screen.getByText('No properties found.')).toBeInTheDocument();
    });
  });

  it('shows toast when API fetch fails on mount', async () => {
    mockedGetProperties.mockRejectedValue(new Error('API error'));
    render(<Page />);
    await waitFor(() => {
      expect(toastModule.toast.error).toHaveBeenCalledWith('Error fetching properties.');
    });
  });

  it('shows toast when API fetch fails on filter submit', async () => {
    mockedGetProperties.mockResolvedValueOnce([]); // Simulates initial successful fetch
    mockedGetProperties.mockRejectedValueOnce(new Error('API error'));
    const { getByText } = render(<Page />);
    await waitFor(() => {
      expect(mockedGetProperties).toHaveBeenCalledTimes(1);
    });
    const searchBtn = getByText('Search');
    searchBtn.click();
    await waitFor(() => {
      expect(toastModule.toast.error).toHaveBeenCalledWith('Error fetching properties.');
    });
  });
});
