import React, { useState } from 'react';

const SearchBarIsland = () => {
    const [query, setQuery] = useState('');
    const [isSearching, setIsSearching] = useState(false);

    const handleSearch = (e) => {
        setQuery(e.target.value);
        if (e.target.value.length > 2) {
            setIsSearching(true);
            // Simulate a search delay
            setTimeout(() => {
                setIsSearching(false);
            }, 800);
        } else {
            setIsSearching(false);
        }
    };

    return (
        <div className="flex-grow relative">
            <input 
                className="w-full px-6 py-4 rounded-xl border-none bg-white text-slate-900 placeholder-slate-400 focus:ring-2 focus:ring-[#4dbdcc]/50 focus:outline-none shadow-sm transition-all" 
                placeholder="¿Qué producto deseas?" 
                type="text"
                value={query}
                onChange={handleSearch}
            />
            {isSearching ? (
                <div className="absolute right-6 top-1/2 -translate-y-1/2">
                    <svg className="animate-spin h-5 w-5 text-[#4dbdcc]" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                </div>
            ) : (
                <span className="material-symbols-outlined absolute right-6 top-1/2 -translate-y-1/2 text-slate-400 cursor-pointer hover:text-[#4dbdcc] transition-colors">
                    search
                </span>
            )}
            
            {query.length > 2 && !isSearching && (
                 <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl shadow-lg border border-slate-100 z-50 p-2 fade-in">
                    <div className="p-3 text-sm text-slate-500">
                        Mostrando resultados para <span className="font-bold text-[#16234d] font-headline">"{query}"</span>...
                    </div>
                </div>
            )}
        </div>
    );
};

export default SearchBarIsland;
