"use client";

import { Property } from '@/types/property';

interface PropertyDetailsProps {
    property: Property;
}

const PropertyDetails = ({ property }: PropertyDetailsProps) => {
    // Show message if property is not found
    if (!property) {
        return <div>Property not found</div>;
    }

    return (
        <div className="container mx-auto p-4 pt-24">
            <div className="bg-white p-4 md:p-8 rounded-lg shadow-md text-gray-800 w-full max-w-screen-xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="relative">
                        {property.images && property.images.length > 0 && (
                            <img src={property.images[0].url} alt={property.name} className="w-full h-64 object-cover rounded-lg shadow-lg mb-6" />
                        )}
                    </div>
                    <div>
                        <h1 className="text-3xl md:text-4xl font-bold mb-4 text-black break-words leading-tight max-w-full">{property.name}</h1>
                        <p className="text-lg md:text-xl text-gray-700 mb-4 break-words">{property.address}</p>
                        <p className="text-2xl md:text-3xl font-semibold text-blue-600 mb-6">${Number(property.price).toLocaleString()}</p>

                        <div className="mb-6">
                            <h2 className="text-xl md:text-2xl font-semibold mb-3 text-black">Details</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-2 md:gap-4">
                                <p><strong>Year:</strong> {property.year}</p>
                            </div>
                        </div>

                        {property.owner && (
                            <div className="mb-6">
                                <h2 className="text-xl md:text-2xl font-semibold mb-3 text-black">Owner Information</h2>
                                <div className="flex items-center">
                                    {property.owner.photo && (
                                        <img src={property.owner.photo} alt={property.owner.name} className="w-16 h-16 rounded-full mr-4" />
                                    )}
                                    <div>
                                        <p className="font-semibold text-black">{property.owner.name}</p>
                                        <p className="text-gray-700">{property.owner.address}</p>
                                        <p className="text-sm text-gray-600">{new Date(property.owner.birthday).toLocaleDateString()}</p>
                                    </div>
                                </div>
                            </div>
                        )}

                        {property.traces && property.traces.length > 0 && (
                            <div>
                                <h2 className="text-xl md:text-2xl font-semibold text-black mb-2">Transaction</h2>
                                <div className="overflow-x-auto">
                                    <ul className="min-w-[340px] md:min-w-0 divide-y divide-gray-300">
                                        {property.traces.map((trace) => (
                                            <li key={trace.id} className="py-2 md:py-4">
                                                <div className="flex flex-col lg:flex-row lg:justify-around lg:items-center gap-1 lg:gap-0">
                                                    <p className="text-sm text-gray-600">Name: {trace.name}</p>
                                                    <p className="text-sm text-gray-600">Date: {new Date(trace.dateSale).toLocaleDateString()}</p>
                                                    <p className="text-sm text-gray-600">Value: ${trace.value.toLocaleString()}</p>
                                                    <p className="text-sm text-gray-600">Tax: ${trace.tax.toLocaleString()}</p>
                                                </div>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PropertyDetails;
