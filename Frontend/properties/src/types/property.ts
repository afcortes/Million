export interface Property {
    id: string;
    name: string;
    address: string;
    price: string;
    year: string;
    owner: Owner | null;
    images: PropertyImage[] | null;
    traces: PropertyTrace[] | null;
}

export interface Owner {
    id: string;
    name: string;
    address: string;
    photo: string;
    birthday: string;
}

export interface PropertyImage {
    id: string;
    url: string;
    enabled: boolean;
}

export interface PropertyTrace {
    id: string;
    dateSale: string;
    name: string;
    value: string;
    tax: string;
}
