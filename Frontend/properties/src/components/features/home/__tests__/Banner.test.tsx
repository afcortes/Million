import React from 'react';
import { render, screen } from '@testing-library/react';
import Banner from '../Banner';

describe('Banner', () => {
  it('should render the main heading', () => {
    render(<Banner />);
    const heading = screen.getByText('#1 Team In The US');
    expect(heading).toBeInTheDocument();
  });

  it('should render the subheading', () => {
    render(<Banner />);
    const subheading = screen.getByText('In New Construction');
    expect(subheading).toBeInTheDocument();
  });

  it('should render the sales information', () => {
    render(<Banner />);
    const sales = screen.getByText('More Than $2.1 Billion');
    expect(sales).toBeInTheDocument();
    const inSales = screen.getByText('In Sales');
    expect(inSales).toBeInTheDocument();
  });
});
