import { fetchApi } from '@/lib/api';
import { Owner } from '@/types/index';

export const getOwners = async (): Promise<Owner[]> => {
    return fetchApi('owners');
};
