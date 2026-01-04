import React, { createContext, useState, useContext } from 'react';

const CurrencyContext = createContext();

export const useCurrency = () => useContext(CurrencyContext);

const countries = [
    { code: 'NG', name: 'Nigeria', currency: 'NGN', symbol: '₦', rate: 1 },
    { code: 'US', name: 'USA', currency: 'USD', symbol: '$', rate: 0.0013 },
    { code: 'GB', name: 'UK', currency: 'GBP', symbol: '£', rate: 0.0010 },
    { code: 'EU', name: 'Europe', currency: 'EUR', symbol: '€', rate: 0.0012 },
];

export const CurrencyProvider = ({ children }) => {
    const [selectedCountry, setSelectedCountry] = useState(countries[0]);

    const formatPrice = (priceInNGN) => {
        const converted = priceInNGN * selectedCountry.rate;
        return `${selectedCountry.symbol}${converted.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    };

    const value = {
        selectedCountry,
        setSelectedCountry,
        countries,
        formatPrice
    };

    return (
        <CurrencyContext.Provider value={value}>
            {children}
        </CurrencyContext.Provider>
    );
};
