import React from 'react';
import { useCurrency } from '../context/CurrencyContext';
import './CountrySelector.css';

const CountrySelector = () => {
    const { selectedCountry, setSelectedCountry, countries } = useCurrency();

    const handleChange = (e) => {
        const countryCode = e.target.value;
        const country = countries.find(c => c.code === countryCode);
        setSelectedCountry(country);
    };

    return (
        <div className="country-selector">
            <select
                value={selectedCountry.code}
                onChange={handleChange}
                className="country-select"
            >
                {countries.map(country => (
                    <option key={country.code} value={country.code}>
                        {country.symbol} {country.name}
                    </option>
                ))}
            </select>
        </div>
    );
};

export default CountrySelector;
