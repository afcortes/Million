// lib/api.ts
import { Property } from "@/types/property";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:5000/api';

/**
 * Generic API fetcher for making HTTP requests to the backend.
 * @param endpoint - API endpoint to call (relative to base URL)
 * @param options - Fetch options (method, headers, body, etc.)
 * @returns Parsed JSON response or null for 204 No Content
 * @throws Error if the request fails or response is not ok
 */
export async function fetchApi(endpoint: string, options: RequestInit = {}) {
  const url = `${API_BASE_URL}/${endpoint}`;

  const defaultOptions: RequestInit = {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    cache: 'no-store', // Prevent caching during build
    ...options,
  };

  try {
    const response = await fetch(url, defaultOptions);

    if (!response.ok) {
      console.error(`API Error: ${response.status} ${response.statusText}`);
      throw new Error('Failed to fetch data from the API');
    }

    if (response.status === 204) {
      return null;
    }

    return await response.json();
  } catch (error) {
    console.error('An error occurred while fetching the API:', error);
    throw error;
  }
}

/**
 * Fetches the list of all properties from the API.
 * @returns Array of Property objects
 */

export async function getProperties(query?: string): Promise<Property[]> {
  const endpoint = query ? `properties?${query}` : 'properties';
  return fetchApi(endpoint);
}

/**
 * Fetches a single property by its ID from the API.
 * @param id - Property ID
 * @returns Property object or null if not found
 */
export async function getPropertyById(id: string): Promise<Property | null> {
  return fetchApi(`properties/${id}`);
}
