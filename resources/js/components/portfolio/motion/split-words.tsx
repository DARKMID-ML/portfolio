import type { CSSProperties, ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { useInView } from './use-in-view';
import { usePrefersReducedMotion } from './use-reduced-motion';

type StyleWithVars = CSSProperties & Record<`--${string}`, string | number>;

export function SplitWords({
    text,
    className,
    wordClassName,
    delay = 0,
    stagger = 0.05,
    active,
}: {
    text: string;
    className?: string;
    wordClassName?: string;
    delay?: number;
    stagger?: number;
    active?: boolean;
}) {
    const [ref, inView] = useInView<HTMLSpanElement>();
    const reduceMotion = usePrefersReducedMotion();
    const words = text.split(' ');
    const isActive = active ?? inView;

    if (reduceMotion) {
        return <span className={className}>{text}</span>;
    }

    return (
        <span
            ref={ref}
            className={cn('mid-words', className)}
            data-active={isActive}
            aria-label={text}
            style={
                {
                    '--word-delay': `${delay}s`,
                    '--word-stagger': `${stagger}s`,
                } as StyleWithVars
            }
        >
            {words.map((word, index) => (
                <span
                    key={`${word}-${index}`}
                    className="mid-word-viewport"
                    aria-hidden="true"
                >
                    <span
                        className={cn('mid-word', wordClassName)}
                        style={{ '--word-index': index } as StyleWithVars}
                    >
                        {word}
                        {index < words.length - 1 ? '\u00A0' : ''}
                    </span>
                </span>
            ))}
        </span>
    );
}

export function LineReveal({
    children,
    className,
    delay = 0,
}: {
    children: ReactNode;
    className?: string;
    delay?: number;
}) {
    const [ref, inView] = useInView<HTMLSpanElement>();
    const reduceMotion = usePrefersReducedMotion();

    if (reduceMotion) {
        return <span className={className}>{children}</span>;
    }

    return (
        <span ref={ref} className={cn('mid-line-viewport', className)}>
            <span
                className="mid-line-inner"
                data-visible={inView}
                style={{ '--line-delay': `${delay}s` } as StyleWithVars}
            >
                {children}
            </span>
        </span>
    );
}
