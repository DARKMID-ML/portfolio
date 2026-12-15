import { ArrowUpRight, Download, Menu, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { ProfileAvatar } from '@/components/portfolio/profile-avatar';
import { navLinks } from '@/config/site';
import { cn } from '@/lib/utils';
import type { Profile } from '@/types/portfolio';

export function Navbar({ profile }: { profile: Profile }) {
    const [scrolled, setScrolled] = useState(false);
    const [hidden, setHidden] = useState(false);
    const [open, setOpen] = useState(false);
    const [active, setActive] = useState('#accueil');
    const lastScrollY = useRef(0);

    useEffect(() => {
        const onScroll = () => {
            const currentY = window.scrollY;

            setScrolled(currentY > 40);
            setHidden(
                currentY > lastScrollY.current && currentY > 520 && !open,
            );
            lastScrollY.current = currentY;

            let current = '#accueil';

            for (const link of navLinks) {
                const element = document.getElementById(link.href.slice(1));

                if (element && element.getBoundingClientRect().top <= 160) {
                    current = link.href;
                }
            }

            setActive(current);
        };

        window.addEventListener('scroll', onScroll, { passive: true });
        onScroll();

        return () => window.removeEventListener('scroll', onScroll);
    }, [open]);

    useEffect(() => {
        document.body.style.overflow = open ? 'hidden' : '';

        return () => {
            document.body.style.overflow = '';
        };
    }, [open]);

    return (
        <>
            <header
                className={cn(
                    'fixed inset-x-0 top-0 z-50 border-b transition-[transform,background-color,border-color,color] duration-500',
                    scrolled || open
                        ? 'border-ink/15 bg-bone/95 text-ink backdrop-blur-xl'
                        : 'border-bone/20 bg-violet/60 text-bone backdrop-blur-sm',
                    hidden ? '-translate-y-[110%]' : 'translate-y-0',
                )}
            >
                <nav
                    className="mx-auto flex h-[4.5rem] max-w-[1440px] items-center justify-between gap-6 px-5 sm:px-8"
                    aria-label="Navigation principale"
                >
                    <a
                        href="#accueil"
                        onClick={() => setOpen(false)}
                        className="group flex items-center gap-3"
                        aria-label={`Revenir à l'accueil — ${profile.name}`}
                    >
                        <span className="h-10 w-8 shrink-0 border border-ink/20 bg-white transition-transform duration-300 group-hover:-rotate-3">
                            <ProfileAvatar
                                name={profile.name}
                                className="h-full w-full object-contain"
                            />
                        </span>
                        <span className="leading-none">
                            <span className="block font-display text-[15px] font-extrabold tracking-[-0.035em]">
                                Mohamed I. Diallo
                            </span>
                            <span className="mt-1 block font-code text-[9px] tracking-[0.12em] opacity-70">
                                Développeur web · Bamako 223
                            </span>
                        </span>
                    </a>

                    <ul className="hidden items-center gap-5 lg:flex">
                        {navLinks.map((link) => (
                            <li key={link.href}>
                                <a
                                    href={link.href}
                                    aria-current={
                                        active === link.href
                                            ? 'location'
                                            : undefined
                                    }
                                    className="group relative inline-flex flex-col py-2 font-code text-[10px] tracking-[0.06em] transition-opacity hover:opacity-100"
                                >
                                    <span
                                        className={cn(
                                            'transition-opacity',
                                            active === link.href
                                                ? 'opacity-100'
                                                : 'opacity-70 group-hover:opacity-100',
                                        )}
                                    >
                                        {link.label}
                                    </span>
                                    <span
                                        className={cn(
                                            'absolute right-0 bottom-0 left-0 h-[2px] origin-left bg-lime transition-transform duration-300',
                                            active === link.href
                                                ? 'scale-x-100'
                                                : 'scale-x-0 group-hover:scale-x-100',
                                        )}
                                    />
                                </a>
                            </li>
                        ))}
                    </ul>

                    <div className="hidden items-center gap-2.5 lg:flex">
                        {profile.cvUrl ? (
                            <a
                                href={profile.cvUrl}
                                aria-label="Télécharger mon CV"
                                className={cn(
                                    'inline-flex h-10 w-10 items-center justify-center border transition-colors duration-300',
                                    scrolled
                                        ? 'border-ink/20 hover:border-ink hover:bg-ink hover:text-bone'
                                        : 'border-bone/30 hover:border-bone hover:bg-bone hover:text-ink',
                                )}
                            >
                                <Download
                                    className="h-3.5 w-3.5"
                                    aria-hidden="true"
                                />
                            </a>
                        ) : null}
                        <a
                            href="#contact"
                            className="group inline-flex h-10 items-center gap-3 bg-ink px-4 font-code text-[10px] tracking-[0.04em] text-lime transition-colors hover:bg-lime hover:text-ink"
                        >
                            Écrire
                            <ArrowUpRight
                                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                aria-hidden="true"
                            />
                        </a>
                    </div>

                    <button
                        type="button"
                        onClick={() => setOpen(true)}
                        aria-label="Ouvrir le menu"
                        aria-expanded={open}
                        className={cn(
                            'inline-flex h-10 w-10 items-center justify-center border transition-colors lg:hidden',
                            scrolled || open
                                ? 'border-ink/25 text-ink'
                                : 'border-bone/35 text-bone',
                        )}
                    >
                        <Menu className="h-5 w-5" aria-hidden="true" />
                    </button>
                </nav>
            </header>

            {open ? (
                <div className="mid-menu fixed inset-0 z-[120] flex flex-col bg-ink text-bone">
                    <div
                        className="weave-grid absolute inset-0 opacity-50"
                        aria-hidden="true"
                    />
                    <div className="relative flex h-[4.5rem] items-center justify-between px-5 sm:px-8">
                        <span className="flex items-center gap-3">
                            <span className="h-9 w-7 border border-bone/35 bg-white">
                                <ProfileAvatar
                                    name={profile.name}
                                    className="h-full w-full object-contain"
                                />
                            </span>
                            <span className="font-code text-[10px] tracking-[0.12em] text-bone/70">
                                MID / 223
                            </span>
                        </span>
                        <button
                            type="button"
                            onClick={() => setOpen(false)}
                            aria-label="Fermer le menu"
                            className="inline-flex h-10 w-10 items-center justify-center border border-bone/35 text-bone"
                        >
                            <X className="h-5 w-5" aria-hidden="true" />
                        </button>
                    </div>

                    <nav
                        className="relative flex flex-1 flex-col justify-center px-5 sm:px-8"
                        aria-label="Navigation mobile"
                    >
                        <ul>
                            {navLinks.map((link, index) => (
                                <li
                                    key={link.href}
                                    className="mid-menu-item border-b border-bone/20"
                                    style={
                                        {
                                            '--menu-index': index,
                                        } as React.CSSProperties
                                    }
                                >
                                    <a
                                        href={link.href}
                                        onClick={() => setOpen(false)}
                                        aria-current={
                                            active === link.href
                                                ? 'location'
                                                : undefined
                                        }
                                        className="flex items-baseline justify-between gap-4 py-2.5 font-display text-[clamp(2.2rem,10vw,4.4rem)] leading-[0.95] font-extrabold tracking-[-0.05em] text-bone transition-colors hover:text-lime"
                                    >
                                        {link.label}
                                        <span className="font-code text-[10px] font-normal tracking-[0.1em] text-bone/65">
                                            {String(index + 1).padStart(2, '0')}
                                        </span>
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    <div className="mid-menu-footer relative border-t border-bone/20 bg-lime px-5 py-6 text-ink sm:px-8">
                        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
                            <div>
                                <p className="font-code text-[9px] tracking-[0.12em] opacity-70">
                                    Écrire directement
                                </p>
                                <a
                                    href={`mailto:${profile.contact.email}`}
                                    className="mt-1 block font-display text-[clamp(1.3rem,4.5vw,2rem)] font-extrabold tracking-[-0.04em] break-all"
                                >
                                    {profile.contact.email}
                                </a>
                            </div>
                            {profile.cvUrl ? (
                                <a
                                    href={profile.cvUrl}
                                    className="inline-flex items-center gap-2 border border-ink/30 px-3 py-2 font-code text-[10px]"
                                >
                                    <Download
                                        className="h-3.5 w-3.5"
                                        aria-hidden="true"
                                    />
                                    CV
                                </a>
                            ) : null}
                        </div>
                    </div>
                </div>
            ) : null}
        </>
    );
}
