import { useEffect, useRef, useState } from 'react';

export function useInView<T extends Element = HTMLDivElement>({
    once = true,
    margin = '0px',
}: { once?: boolean; margin?: string } = {}) {
    const ref = useRef<T | null>(null);
    const [inView, setInView] = useState(false);

    useEffect(() => {
        const node = ref.current;

        if (!node) {
            return;
        }

        if (typeof IntersectionObserver === 'undefined') {
            setInView(true);

            return;
        }

        const observer = new IntersectionObserver(
            (entries) => {
                const entry = entries[0];

                if (!entry) {
                    return;
                }

                if (entry.isIntersecting) {
                    setInView(true);

                    if (once) {
                        observer.disconnect();
                    }
                } else if (!once) {
                    setInView(false);
                }
            },
            { rootMargin: margin, threshold: 0.05 },
        );

        observer.observe(node);

        return () => observer.disconnect();
    }, [once, margin]);

    return [ref, inView] as const;
}
