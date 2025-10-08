import React from 'react';
import { render, screen } from '@testing-library/react';
import Header from '../Header';

jest.mock('next/navigation', () => ({
  usePathname: jest.fn(),
}));

describe('Header', () => {
  it('should render the logo', () => {
    render(<Header />);
    const logo = screen.getByAltText('Million Luxury Logo');
    expect(logo).toBeInTheDocument();
  });

  it('should have a link to the homepage', () => {
    render(<Header />);
    const link = screen.getByRole('link');
    expect(link).toHaveAttribute('href', '/');
  });
});
