'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { brands, Brand } from './brands';

interface BrandContextType {
    activeBrand: Brand;
    setActiveBrand: (brand: Brand) => void;
}

const BrandContext = createContext<BrandContextType | undefined>(undefined);

export function BrandProvider({ children }: { children: React.ReactNode }) {
    // Default to the first brand (Medal Social)
    const [activeBrand, setActiveBrand] = useState<Brand>(brands[0]);

    // Optional: Persist to local storage
    useEffect(() => {
        const savedBrandId = localStorage.getItem('activeBrandId');
        if (savedBrandId) {
            const found = brands.find(b => b.id === savedBrandId);
            // eslint-disable-next-line
            if (found) setActiveBrand(found);
        }
    }, []);

    const handleSetBrand = (brand: Brand) => {
        setActiveBrand(brand);
        localStorage.setItem('activeBrandId', brand.id);
    };

    return (
        <BrandContext.Provider value={{ activeBrand, setActiveBrand: handleSetBrand }}>
            {children}
        </BrandContext.Provider>
    );
}

export function useBrand() {
    const context = useContext(BrandContext);
    if (context === undefined) {
        throw new Error('useBrand must be used within a BrandProvider');
    }
    return context;
}
