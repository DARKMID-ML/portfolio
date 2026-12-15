import { useEffect, useState } from 'react';

export function ScrollProgress() {
    const [percent, setPercent] = useState(0);

    useEffect(() => {
        let frame = 0;
        let lastPercent = -1;

        const update = () => {
            frame = 0;
            const documentElement = document.documentElement;
            const max = documentElement.scrollHeight - window.innerHeight;
            const progress =
                max > 0 ? Math.min(Math.max(window.scrollY / max, 0), 1) : 0;

            documentElement.style.setProperty(
                '--scroll-progress',
                progress.toFixed(4),
            );

            const next = Math.round(progress * 100);

            if (next !== lastPercent) {
                lastPercent = next;
                setPercent(next);
            }
        };

        const requestUpdate = () => {
            if (!frame) {
                frame = window.requestAnimationFrame(update);
            }
        };

        window.addEventListener('scroll', requestUpdate, { passive: true });
        window.addEventListener('resize', requestUpdate);
        update();

        return () => {
            window.removeEventListener('scroll', requestUpdate);
            window.removeEventListener('resize', requestUpdate);

            if (frame) {
                window.cancelAnimationFrame(frame);
            }
        };
    }, []);

    return (
        <>
            <div
                className="fixed inset-x-0 bottom-0 z-[96] h-[3px] bg-ink/20 min-[1536px]:hidden"
                aria-hidden="true"
            >
                <div className="scroll-progress-bar h-full origin-left bg-lime" />
            </div>

            <div
                className="fixed top-1/2 right-5 z-[96] hidden -translate-y-1/2 min-[1536px]:block"
                aria-hidden="true"
            >
                <div className="flex flex-col items-center gap-2 border border-ink/25 bg-bone/90 px-1.5 py-2 text-ink shadow-[3px_3px_0_0_var(--color-ink)] backdrop-blur">
                    <span className="font-code text-[7px] tracking-[0.1em] text-ink/65 [writing-mode:vertical-rl]">
                        DOSSIER / 223
                    </span>
                    <div className="relative h-28 w-[3px] overflow-hidden bg-ink/20 lg:h-36">
                        <div className="scroll-progress-vertical absolute inset-0 origin-top bg-lime" />
                    </div>
                    <span className="font-display text-[10px] leading-none font-extrabold tabular-nums">
                        {String(percent).padStart(3, '0')}
                    </span>
                    <span className="h-1.5 w-1.5 bg-pine" />
                </div>
            </div>
        </>
    );
}
