import { useCallback, useEffect, useRef, useState } from 'react';
import { ProfileAvatar } from '@/components/portfolio/profile-avatar';
import { usePrefersReducedMotion } from './use-reduced-motion';

const INTRO_KEY = 'portfolio-intro';
const INTRO_DURATION = 700;
const EXIT_MS = 450;
const SEGMENTS = 12;

export function Intro({ onDone, name }: { onDone: () => void; name: string }) {
    const reduceMotion = usePrefersReducedMotion();
    const finished = useRef(false);
    const exitTimer = useRef<number | null>(null);
    const [visible, setVisible] = useState(() => {
        if (typeof window === 'undefined') {
            return true;
        }

        return window.sessionStorage.getItem(INTRO_KEY) !== 'done';
    });
    const [exiting, setExiting] = useState(false);
    const [progressSegments, setProgressSegments] = useState(0);

    const finish = useCallback(() => {
        if (finished.current) {
            return;
        }

        finished.current = true;
        onDone();
    }, [onDone]);

    useEffect(() => {
        if (!visible) {
            finish();

            return;
        }

        if (reduceMotion) {
            window.sessionStorage.setItem(INTRO_KEY, 'done');
            setVisible(false);
            finish();

            return;
        }

        const startedAt = window.performance.now();
        let frame = 0;
        let lastSegment = -1;

        const tick = () => {
            const elapsed = window.performance.now() - startedAt;
            const nextSegment = Math.min(
                SEGMENTS,
                Math.floor((elapsed / INTRO_DURATION) * SEGMENTS),
            );

            if (nextSegment !== lastSegment) {
                lastSegment = nextSegment;
                setProgressSegments(nextSegment);
            }

            if (nextSegment < SEGMENTS) {
                frame = window.requestAnimationFrame(tick);

                return;
            }

            window.sessionStorage.setItem(INTRO_KEY, 'done');
            finish();
            setExiting(true);
            exitTimer.current = window.setTimeout(() => {
                setVisible(false);
                exitTimer.current = null;
            }, EXIT_MS);
        };

        frame = window.requestAnimationFrame(tick);

        return () => window.cancelAnimationFrame(frame);
    }, [finish, reduceMotion, visible]);

    useEffect(
        () => () => {
            if (exitTimer.current) {
                window.clearTimeout(exitTimer.current);
            }
        },
        [],
    );

    if (!visible) {
        return null;
    }

    const progress = Math.round((progressSegments / SEGMENTS) * 100);

    return (
        <div
            className={`mid-intro-overlay fixed inset-0 z-[200] flex flex-col justify-between overflow-hidden bg-violet px-5 py-6 text-bone sm:px-10 sm:py-8 ${exiting ? 'mid-intro-exit' : ''}`}
            aria-label="Ouverture du dossier"
        >
            <div
                className="weave-grid absolute inset-0 opacity-50"
                aria-hidden="true"
            />
            <div
                className="halftone-light absolute inset-0 opacity-10"
                aria-hidden="true"
            />

            <div className="relative flex items-center justify-between gap-4 border-b border-bone/25 pb-3 font-code text-[9px] tracking-[0.1em] text-bone/70">
                <span>PORTFOLIO / 2026</span>
                <span>BAMAKO / MALI · 223</span>
            </div>

            <div className="relative flex flex-1 items-center">
                <div className="w-full">
                    <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
                        <div>
                            <p className="font-code text-[9px] tracking-[0.14em] text-lime">
                                OUVERTURE DU DOSSIER
                            </p>
                            <p className="mt-2 font-display text-[clamp(4.2rem,16vw,12rem)] leading-[0.75] font-extrabold tracking-[-0.07em]">
                                MID
                                <span className="text-outline-bone">/223</span>
                            </p>
                            <p className="mt-4 max-w-md text-[13px] leading-relaxed text-bone/70">
                                {name}
                                <br />
                                Développeur web junior · Bamako, Mali
                            </p>
                        </div>
                        <span className="h-28 w-20 shrink-0 border-2 border-bone bg-white p-1">
                            <ProfileAvatar
                                name={name}
                                className="h-full w-full object-contain"
                                float
                            />
                        </span>
                    </div>

                    <div className="mt-12 flex items-end justify-between gap-4">
                        <div className="flex flex-1 gap-1">
                            {Array.from({ length: SEGMENTS }).map(
                                (_, index) => (
                                    <span
                                        key={index}
                                        className={`h-3 flex-1 transition-colors duration-150 ${
                                            index < progressSegments
                                                ? 'bg-lime'
                                                : 'bg-bone/20'
                                        }`}
                                    />
                                ),
                            )}
                        </div>
                        <p className="font-display text-3xl leading-none font-extrabold tabular-nums">
                            {String(progress).padStart(3, '0')}
                        </p>
                    </div>
                </div>
            </div>

            <div className="relative flex flex-wrap items-center justify-between gap-3 border-t border-bone/25 pt-3 font-code text-[8px] tracking-[0.1em] text-bone/65">
                <span>DUT INFORMATIQUE DE GESTION · ESCAE 2025</span>
                <span>CHARGEMENT DE L’ATELIER</span>
            </div>
        </div>
    );
}
