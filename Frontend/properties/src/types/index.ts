export interface PropertyImage {
    id: string;
    url: string;
    enabled: boolean;
}

export interface Property {
    id: string;
    name: string;
    address: string;
    price: number;
    codeInternal: string;
    year: number;
    ownerId: string;
    images: PropertyImage[];
}

export interface Owner {
    id: string;
    name: string;
    address: string;
    photo: string;
    birthday: string;
}
