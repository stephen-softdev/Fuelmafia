import { useEffect } from 'react';

const useIntersectionObserver = () => {
    useEffect(() => {
        const fadeElements = document.querySelectorAll('.fade-in-up');
        
        const revealOptions = {
            threshold: 0.15,
            rootMargin: "0px 0px -50px 0px"
        };

        const revealOnScroll = new IntersectionObserver(function(entries, observer) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        }, revealOptions);

        fadeElements.forEach(element => {
            revealOnScroll.observe(element);
        });

        return () => {
            fadeElements.forEach(element => {
                revealOnScroll.unobserve(element);
            });
        };
    }, []);
};

export default useIntersectionObserver;
