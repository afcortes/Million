import '@testing-library/jest-dom';
import { render, waitFor } from '@testing-library/react';
import Page from '../page';
import { getProperties } from '@/lib/api';
import * as toastModule from 'react-hot-toast';

jest.mock('@/lib/api');

describe('Page API error handling', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    jest.spyOn(toastModule.toast, 'error').mockImplementation(jest.fn());
  });

  it('shows toast when API fetch fails on mount', async () => {
    (getProperties as jest.Mock).mockRejectedValue(new Error('API error'));
    render(<Page />);
    await waitFor(() => {
      expect(toastModule.toast.error).toHaveBeenCalledWith('Error fetching properties.');
    });
  });

  it('shows toast when API fetch fails on filter submit', async () => {
    (getProperties as jest.Mock).mockResolvedValueOnce([]); // initial fetch
    (getProperties as jest.Mock).mockRejectedValueOnce(new Error('API error'));
    const { getByText } = render(<Page />);
    await waitFor(() => {
      expect(getProperties).toHaveBeenCalledTimes(1);
    });
    const searchBtn = getByText('Search');
    searchBtn.click();
    await waitFor(() => {
      expect(toastModule.toast.error).toHaveBeenCalledWith('An error occurred while getting properties.');
    });
  });
});
