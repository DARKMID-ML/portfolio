import {
    useEffect,
    useRef,
    useState,
    type CSSProperties,
    type ReactNode,
} from 'react';
import { cn } from '@/lib/utils';

export function DeferredMount({
    id,
    className,
    minHeight = '100svh',
    rootMargin = '300px',
    children,
}: {
    id?: string;
    className?: string;
    minHeight?: CSSProperties['minHeight'];
    rootMargin?: string;
    children: ReactNode;
}) {
    const ref = useRef<HTMLDivElement>(null);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        if (mounted) {
            return;
        }

        if (id && window.location.hash === `#${id}`) {
            setMounted(true);

            return;
        }

        const node = ref.current;

        if (!node || typeof IntersectionObserver === 'undefined') {
            setMounted(true);

            return;
        }

        const observer = new IntersectionObserver(
            (entries) => {
                if (entries.some((entry) => entry.isIntersecting)) {
                    setMounted(true);
                    observer.disconnect();
                }
            },
            { rootMargin, threshold: 0 },
        );

        observer.observe(node);

        return () => observer.disconnect();
    }, [id, mounted, rootMargin]);

    useEffect(() => {
        if (!mounted || !id || window.location.hash !== `#${id}`) {
            return;
        }

        let frame = 0;

        const align = () => {
            frame = 0;
            const node = ref.current;

            if (!node) {
                return;
            }

            const top = node.getBoundingClientRect().top + window.scrollY - 80;

            if (Math.abs(window.scrollY - top) <= 4) {
                return;
            }

            const root = document.documentElement;
            const previous = root.style.scrollBehavior;

            root.style.scrollBehavior = 'auto';
            window.scrollTo(0, top);
            root.style.scrollBehavior = previous;
        };

        const schedule = () => {
            if (!frame) {
                frame = window.requestAnimationFrame(align);
            }
        };

        const resizeObserver =
            typeof ResizeObserver === 'undefined'
                ? null
                : new ResizeObserver(schedule);

        if (ref.current && resizeObserver) {
            resizeObserver.observe(ref.current);
        }

        schedule();
        window.addEventListener('hashchange', schedule);

        return () => {
            window.removeEventListener('hashchange', schedule);
            resizeObserver?.disconnect();

            if (frame) {
                window.cancelAnimationFrame(frame);
            }
        };
    }, [id, mounted]);

    return (
        <div
            ref={ref}
            id={id}
            className={cn('mid-deferred scroll-mt-20', className)}
            style={mounted ? undefined : { minHeight }}
        >
            {mounted ? children : null}
        </div>
    );
}
