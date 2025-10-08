import React from "react";
import { useForm } from "react-hook-form";

interface PropertyFiltersProps {
    onSubmit: (values: {
        name: string;
        address: string;
        minPrice: string;
        maxPrice: string;
    }) => void;
}

const PropertyFilters: React.FC<PropertyFiltersProps> = ({ onSubmit }) => {
    const {
        register,
        handleSubmit,
        watch,
        formState: { errors }
    } = useForm<{ name: string; address: string; minPrice: string; maxPrice: string }>();
    const minPriceValue = watch('minPrice');
    const maxPriceValue = watch('maxPrice');

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 gap-4 sm:px-4 px-0 bg-gray-100 py-4 rounded">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col">
                    <input
                        type="text"
                        placeholder="Filter by name"
                        {...register("name")}
                        className="border border-black rounded px-3 py-2 w-full bg-white text-black placeholder-gray-400 shadow-none"
                    />
                </div>
                <div className="flex flex-col">
                    <input
                        type="text"
                        placeholder="Filter by address"
                        {...register("address")}
                        className="border border-black rounded px-3 py-2 w-full bg-white text-black placeholder-gray-400 shadow-none"
                    />
                </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                <div className="flex flex-col">
                    <input
                        type="text"
                        placeholder="Min Price"
                        {...register("minPrice", {
                            validate: value => {
                                if (value === '') return true;
                                if (/^-\d+(\.\d+)?$/.test(value)) return 'The number must be positive';
                                if (!/^\d+(\.\d+)?$/.test(value)) return 'Only valid numbers allowed';
                                if (maxPriceValue && value && parseFloat(value) > parseFloat(maxPriceValue)) {
                                    return 'Min price must be less than max price';
                                }
                                return true;
                            }
                        })}
                        className="border border-black rounded px-3 py-2 w-full bg-white text-black placeholder-gray-400 shadow-none"
                    />
                    <span className="text-xs text-red-500 min-h-[1.2em]">
                        {typeof errors.minPrice?.message === 'string' ? errors.minPrice.message : ''}
                    </span>
                </div>
                <div className="flex flex-col">
                    <input
                        type="text"
                        placeholder="Max Price"
                        {...register("maxPrice", {
                            validate: value => {
                                if (value === '') return true;
                                if (/^-\d+(\.\d+)?$/.test(value)) return 'The number must be positive';
                                if (!/^\d+(\.\d+)?$/.test(value)) return 'Only valid numbers allowed';
                                if (minPriceValue && value && parseFloat(value) < parseFloat(minPriceValue)) {
                                    return 'Max price must be greater than min price';
                                }
                                return true;
                            }
                        })}
                        className="border border-black rounded px-3 py-2 w-full bg-white text-black placeholder-gray-400 shadow-none"
                    />
                    <span className="text-xs text-red-500 min-h-[1.2em]">
                        {typeof errors.maxPrice?.message === 'string' ? errors.maxPrice.message : ''}
                    </span>
                </div>
            </div>
            <div className="flex justify-end">
                <button
                    type="submit"
                    className="mt-2 w-full sm:w-auto px-6 py-2 bg-black text-white rounded shadow hover:bg-gray-800 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-black focus:ring-opacity-50"
                >
                    Search
                </button>
            </div>
        </form>
    );
};

export default PropertyFilters;
