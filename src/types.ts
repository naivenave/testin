export interface Product {
    id: string;
    name: string;
    description: string;
    price: number;
    imageUrl: string;
    category: string;
    brand: string;
}

export interface Filter {
    category?: string;
    brand?: string;
    minPrice?: number;
    maxPrice?: number;
    searchTerm?: string;
}

export type LayoutType = 'layout-A' | 'layout-B';

export interface LayoutConfig {
    mainClass: string;
    navbarClass: string;
    searchClass: string;
    filtersClass: string;
    listingClass: string;
    bannerClass?: string;
}

export const layoutConfigs: Record<LayoutType, LayoutConfig> = {
    'layout-A': {
        mainClass: 'grid grid-cols-1 md:grid-cols-4 gap-4',
        navbarClass: 'col-span-full',
        searchClass: 'col-span-full',
        filtersClass: 'md:col-span-1',
        listingClass: 'md:col-span-3',
        bannerClass: 'col-span-full',
    },
    'layout-B': {
        mainClass: 'flex flex-col',
        navbarClass: 'order-1',
        searchClass: 'order-3',
        filtersClass: 'order-2',
        listingClass: 'order-4',
        bannerClass: 'order-0',
    },
};
