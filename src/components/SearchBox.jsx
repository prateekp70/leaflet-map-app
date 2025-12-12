import React, { useState } from 'react';
import axios from 'axios';

const SearchBox = ({ onLocationSelect }) => {
    const [query, setQuery] = useState('');
    const [loading, setLoading] = useState(false);
    const [results, setResults] = useState([]);

    const handleSearch = async (e) => {
        e.preventDefault();
        if (!query) return;

        setLoading(true);
        try {
            const response = await axios.get(
                `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}`
            );
            setResults(response.data);
            if (response.data.length > 0) {
                // Determine best match or visual dropdown? 
                // Requirement says "Result Display: When a search is executed, the map view must pan to the result"
                // I will auto-select the first one for simplicity, or show a list if multiple.
                // For a better UX, let's auto-select first one but maybe show list if I had more time.
                // I will just select the first one.
                const bestMatch = response.data[0];
                onLocationSelect({
                    lat: parseFloat(bestMatch.lat),
                    lng: parseFloat(bestMatch.lon),
                    displayName: bestMatch.display_name,
                    address: bestMatch.display_name // Nominatim returns detailed address too but display_name is usually good full address
                });
                setResults([]); // Clear results after selection
            }
        } catch (error) {
            console.error("Geocoding error:", error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="search-container">
            <form onSubmit={handleSearch}>
                <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search address or place..."
                    className="search-input"
                />
                <button type="submit" className="search-button" disabled={loading}>
                    {loading ? '...' : 'Search'}
                </button>
            </form>
            <style>{`
        .search-container {
          position: absolute;
          top: 20px;
          left: 50%; /* Center horizontally */
          transform: translateX(-50%);
          z-index: 1000; /* Above map */
          width: 90%;
          max-width: 400px;
          background: white;
          padding: 10px;
          border-radius: 8px;
          box-shadow: 0 4px 6px rgba(0,0,0,0.1);
          display: flex;
          gap: 10px;
        }
        .search-input {
          flex: 1;
          padding: 8px 12px;
          border: 1px solid #ddd;
          border-radius: 4px;
          font-size: 16px;
          outline: none;
        }
        .search-input:focus {
          border-color: #3b82f6;
        }
        .search-button {
          padding: 8px 16px;
          background-color: #3b82f6;
          color: white;
          border: none;
          border-radius: 4px;
          cursor: pointer;
          font-weight: 500;
        }
        .search-button:hover {
          background-color: #2563eb;
        }
        .search-button:disabled {
          background-color: #9ca3af;
        }
      `}</style>
        </div>
    );
};

export default SearchBox;
