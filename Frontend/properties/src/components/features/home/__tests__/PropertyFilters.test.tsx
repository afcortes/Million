    it('shows error if minPrice is greater than maxPrice', async () => {
        setup();
        await act(async () => {
            fireEvent.change(screen.getByPlaceholderText('Min Price'), { target: { value: '300' } });
            fireEvent.change(screen.getByPlaceholderText('Max Price'), { target: { value: '200' } });
            fireEvent.click(screen.getByText('Search'));
        });
        expect(await screen.findByText('Min price must be less than max price')).toBeInTheDocument();
    });

    it('shows error if maxPrice is less than minPrice', async () => {
        setup();
        await act(async () => {
            fireEvent.change(screen.getByPlaceholderText('Min Price'), { target: { value: '400' } });
            fireEvent.change(screen.getByPlaceholderText('Max Price'), { target: { value: '100' } });
            fireEvent.click(screen.getByText('Search'));
        });
        expect(await screen.findByText('Max price must be greater than min price')).toBeInTheDocument();
    });
    it('accepts submit with all fields empty', async () => {
        const onSubmit = jest.fn();
        setup(onSubmit);
        await act(async () => {
            fireEvent.click(screen.getByText('Search'));
        });
        await waitFor(() => expect(onSubmit).toHaveBeenCalled());
    });

    it('accepts submit with all fields valid', async () => {
        const onSubmit = jest.fn();
        setup(onSubmit);
        await act(async () => {
            fireEvent.change(screen.getByPlaceholderText('Filter by name'), { target: { value: 'House' } });
            fireEvent.change(screen.getByPlaceholderText('Filter by address'), { target: { value: 'City' } });
            fireEvent.change(screen.getByPlaceholderText('Min Price'), { target: { value: '100' } });
            fireEvent.change(screen.getByPlaceholderText('Max Price'), { target: { value: '200' } });
            fireEvent.click(screen.getByText('Search'));
        });
        await waitFor(() => expect(onSubmit).toHaveBeenCalled());
    });

    it('accepts submit with only name and address', async () => {
        const onSubmit = jest.fn();
        setup(onSubmit);
        await act(async () => {
            fireEvent.change(screen.getByPlaceholderText('Filter by name'), { target: { value: 'Apartment' } });
            fireEvent.change(screen.getByPlaceholderText('Filter by address'), { target: { value: 'Street' } });
            fireEvent.click(screen.getByText('Search'));
        });
        await waitFor(() => expect(onSubmit).toHaveBeenCalled());
    });

    it('removes error when value is corrected', async () => {
        setup();
        await act(async () => {
            fireEvent.change(screen.getByPlaceholderText('Min Price'), { target: { value: '-100' } });
            fireEvent.click(screen.getByText('Search'));
        });
        expect(await screen.findByText('The number must be positive')).toBeInTheDocument();
        await act(async () => {
            fireEvent.change(screen.getByPlaceholderText('Min Price'), { target: { value: '100' } });
            fireEvent.click(screen.getByText('Search'));
        });
        await waitFor(() => expect(screen.queryByText('The number must be positive')).toBeNull());
    });
import React from 'react';
import { render, screen, fireEvent, act, waitFor } from '@testing-library/react';
import PropertyFilters from '../PropertyFilters';

const setup = (onSubmit = jest.fn()) => {
    render(<PropertyFilters onSubmit={onSubmit} />);
};

describe('PropertyFilters', () => {
    it('renders all filter inputs', () => {
        setup();
        expect(screen.getByPlaceholderText('Filter by name')).toBeInTheDocument();
        expect(screen.getByPlaceholderText('Filter by address')).toBeInTheDocument();
        expect(screen.getByPlaceholderText('Min Price')).toBeInTheDocument();
        expect(screen.getByPlaceholderText('Max Price')).toBeInTheDocument();
    });

    it('shows error for negative minPrice', async () => {
        setup();
        fireEvent.change(screen.getByPlaceholderText('Min Price'), { target: { value: '-100' } });
        fireEvent.click(screen.getByText('Search'));
        expect(await screen.findByText('The number must be positive')).toBeInTheDocument();
    });

    it('shows error for non-numeric minPrice', async () => {
        setup();
        fireEvent.change(screen.getByPlaceholderText('Min Price'), { target: { value: 'abc' } });
        fireEvent.click(screen.getByText('Search'));
        expect(await screen.findByText('Only valid numbers allowed')).toBeInTheDocument();
    });

    it('accepts valid positive minPrice', async () => {
        const onSubmit = jest.fn();
        setup(onSubmit);
        await act(async () => {
            fireEvent.change(screen.getByPlaceholderText('Min Price'), { target: { value: '100' } });
            fireEvent.click(screen.getByText('Search'));
        });
        await waitFor(() => expect(onSubmit).toHaveBeenCalled());
    });

    it('shows error for negative maxPrice', async () => {
        setup();
        fireEvent.change(screen.getByPlaceholderText('Max Price'), { target: { value: '-200' } });
        fireEvent.click(screen.getByText('Search'));
        expect(await screen.findByText('The number must be positive')).toBeInTheDocument();
    });

    it('shows error for non-numeric maxPrice', async () => {
        setup();
        fireEvent.change(screen.getByPlaceholderText('Max Price'), { target: { value: 'xyz' } });
        fireEvent.click(screen.getByText('Search'));
        expect(await screen.findByText('Only valid numbers allowed')).toBeInTheDocument();
    });

    it('accepts valid positive maxPrice', async () => {
        const onSubmit = jest.fn();
        setup(onSubmit);
        await act(async () => {
            fireEvent.change(screen.getByPlaceholderText('Max Price'), { target: { value: '200' } });
            fireEvent.click(screen.getByText('Search'));
        });
        await waitFor(() => expect(onSubmit).toHaveBeenCalled());
    });
});
