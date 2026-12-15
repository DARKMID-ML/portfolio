import {
    Children,
    cloneElement,
    isValidElement,
    type CSSProperties,
    type ReactNode,
} from 'react';
import { cn } from '@/lib/utils';
import { useInView } from './use-in-view';

type StyleWithVars = CSSProperties & Record<`--${string}`, string | number>;

export function Reveal({
    children,
    className,
    delay = 0,
    x = 0,
    y = 30,
    once = true,
}: {
    children: ReactNode;
    className?: string;
    delay?: number;
    x?: number;
    y?: number;
    once?: boolean;
}) {
    const [ref, inView] = useInView<HTMLDivElement>({
        once,
        margin: '-10% 0px -10% 0px',
    });

    return (
        <div
            ref={ref}
            className={cn('mid-reveal', className)}
            data-visible={inView}
            style={
                {
                    '--reveal-x': `${x}px`,
                    '--reveal-y': `${y}px`,
                    '--reveal-delay': `${delay}s`,
                } as StyleWithVars
            }
        >
            {children}
        </div>
    );
}

export function RevealList({
    children,
    className,
    stagger = 0.08,
    delay = 0,
}: {
    children: ReactNode;
    className?: string;
    stagger?: number;
    delay?: number;
}) {
    const [ref, inView] = useInView<HTMLDivElement>({
        margin: '-10% 0px -10% 0px',
    });

    return (
        <div
            ref={ref}
            className={cn('mid-stagger', className)}
            data-visible={inView}
            style={
                {
                    '--stagger-step': `${stagger}s`,
                    '--stagger-delay': `${delay}s`,
                } as StyleWithVars
            }
        >
            {Children.map(children, (child, index) => {
                if (
                    !isValidElement<{
                        className?: string;
                        style?: CSSProperties;
                    }>(child)
                ) {
                    return child;
                }

                return cloneElement(child, {
                    className: cn(child.props.className, 'mid-stagger-item'),
                    style: {
                        ...child.props.style,
                        '--stagger-index': index,
                    } as StyleWithVars,
                });
            })}
        </div>
    );
}

export function RevealItem({
    children,
    className,
    y = 24,
}: {
    children: ReactNode;
    className?: string;
    y?: number;
}) {
    return (
        <div
            className={cn('mid-stagger-item', className)}
            style={{ '--reveal-y': `${y}px` } as StyleWithVars}
        >
            {children}
        </div>
    );
}
