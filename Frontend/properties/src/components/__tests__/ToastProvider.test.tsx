import { render } from '@testing-library/react';
import ToastProvider from '../ToastProvider';

// Test for ToastProvider component rendering

describe('ToastProvider', () => {
  it('renders without crashing', () => {
    const { container } = render(<ToastProvider />);
    expect(container).toBeInTheDocument();
  });
});
