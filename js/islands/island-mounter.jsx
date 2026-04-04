import React from 'react';
import { createRoot } from 'react-dom/client';
import SearchBarIsland from './components/SearchBarIsland';

// Registry of available island components
const IslandRegistry = {
    'SearchBar': SearchBarIsland
};

// Mount all detected islands in the DOM
export function mountIslands() {
    const islandNodes = document.querySelectorAll('[data-island]');
    
    islandNodes.forEach((node) => {
        const islandName = node.getAttribute('data-island');
        const Component = IslandRegistry[islandName];

        if (!Component) {
            console.warn(`Island component "${islandName}" not found in registry.`);
            return;
        }

        // Pass any data attributes as props
        const props = { ...node.dataset };
        // Remove the island attribute so we don't pass it as a prop
        delete props.island;

        const root = createRoot(node);
        root.render(<Component {...props} />);
        console.log(`Mounted island: ${islandName}`);
    });
}

// Run on mount
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mountIslands);
} else {
    mountIslands();
}
