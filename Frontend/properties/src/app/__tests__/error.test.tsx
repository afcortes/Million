import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import ErrorComponent from '../error';

describe('Error Component', () => {
  const mockError = {
    name: 'TestError',
    message: 'Test error message',
  };
  const mockReset = jest.fn();

  beforeEach(() => {
    // Mock console.error para evitar que se muestre en la salida de la prueba
    jest.spyOn(console, 'error').mockImplementation(() => {});
  });

  afterEach(() => {
    // Limpia el mock después de cada prueba
    (console.error as jest.Mock).mockRestore();
    jest.clearAllMocks();
  });

  it('should render the error message', () => {
    render(<ErrorComponent error={mockError as any} reset={mockReset} />);
    
    expect(screen.getByText('Oops! Something went wrong.')).toBeInTheDocument();
    expect(screen.getByText('Test error message')).toBeInTheDocument();
  });

  it('should render a default message if error.message is not present', () => {
    const errorWithoutMessage = { name: 'TestError', message: '' };
    render(<ErrorComponent error={errorWithoutMessage as any} reset={mockReset} />);
    
    expect(screen.getByText('An error occurred while loading this page.')).toBeInTheDocument();
  });

    it('should call the reset function when the "Try again" button is clicked', () => {
    render(<ErrorComponent error={mockError as any} reset={mockReset} />);
    
    const resetButton = screen.getByRole('button', { name: /Try again/i });
    fireEvent.click(resetButton);
    
    expect(mockReset).toHaveBeenCalledTimes(1);
  });

  it('should log the error to the console', () => {
    render(<ErrorComponent error={mockError as any} reset={mockReset} />);
    
    expect(console.error).toHaveBeenCalledWith(mockError);
  });
});
