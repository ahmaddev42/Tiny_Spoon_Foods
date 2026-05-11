import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export function useScrollToHash() {
    const location = useLocation();

    useEffect(() => {
        if (location.hash) {
            // Small delay to ensure the DOM is ready
            const timer = setTimeout(() => {
                const id = location.hash.replace('#', '');
                const element = document.getElementById(id);

                if (element) {
                    // Get header height for offset
                    const headerOffset = 100; // Adjust based on your header height
                    const elementPosition = element.getBoundingClientRect().top;
                    const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                    window.scrollTo({
                        top: offsetPosition,
                        behavior: 'smooth'
                    });
                }
            }, 100);

            return () => clearTimeout(timer);
        } else {
            // If no hash, scroll to top
            window.scrollTo(0, 0);
        }
    }, [location.hash, location.pathname]);
}
