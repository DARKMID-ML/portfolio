import { Head } from '@inertiajs/react';
import { lazy, Suspense, useCallback, useState } from 'react';
import { Hero } from '@/components/portfolio/hero';
import { Intro } from '@/components/portfolio/motion/intro';
import { DeferredMount } from '@/components/portfolio/motion/deferred-mount';
import { ScrollProgress } from '@/components/portfolio/motion/scroll-progress';
import { Navbar } from '@/components/portfolio/navbar';
import type { PortfolioProps } from '@/types/portfolio';

const About = lazy(() =>
    import('@/components/portfolio/about').then((m) => ({ default: m.About })),
);
const Skills = lazy(() =>
    import('@/components/portfolio/skills').then((m) => ({
        default: m.Skills,
    })),
);
const Projects = lazy(() =>
    import('@/components/portfolio/projects').then((m) => ({
        default: m.Projects,
    })),
);
const Services = lazy(() =>
    import('@/components/portfolio/services').then((m) => ({
        default: m.Services,
    })),
);
const Contact = lazy(() =>
    import('@/components/portfolio/contact').then((m) => ({
        default: m.Contact,
    })),
);
const Footer = lazy(() =>
    import('@/components/portfolio/footer').then((m) => ({
        default: m.Footer,
    })),
);

function SectionFallback() {
    return (
        <div className="min-h-[70svh] bg-bone" aria-hidden="true">
            <div className="mx-auto max-w-[1440px] px-5 py-24 sm:px-8">
                <div className="h-3 w-24 bg-ink/10" />
                <div className="mt-6 h-10 w-2/3 bg-ink/[0.06]" />
                <div className="mt-10 grid gap-4 sm:grid-cols-2">
                    <div className="h-32 bg-ink/[0.04]" />
                    <div className="h-32 bg-ink/[0.04]" />
                </div>
            </div>
        </div>
    );
}

export default function Home({
    profile,
    projects,
    skillCategories,
    timeline,
    services,
}: PortfolioProps) {
    const [introReady, setIntroReady] = useState(false);
    const handleIntroDone = useCallback(() => setIntroReady(true), []);
    const title = `${profile.name} — ${profile.role} | Bamako, Mali`;
    const description = `${profile.tagline} Portfolio de ${profile.name}, ${profile.role.toLowerCase()} basé à ${profile.location}.`;

    return (
        <div className="public-site">
            <Intro onDone={handleIntroDone} name={profile.name} />
            <ScrollProgress />

            <Head title={title}>
                <meta name="description" content={description} />
                <meta
                    name="keywords"
                    content="portfolio Bamako, développeur web junior Mali, informatique de gestion, stage informatique Bamako, HTML CSS Python"
                />
                <meta name="author" content={profile.name} />
                <meta property="og:type" content="website" />
                <meta property="og:locale" content="fr_FR" />
                <meta property="og:title" content={title} />
                <meta property="og:description" content={description} />
            </Head>

            <Navbar profile={profile} />

            <main className="relative flex-1">
                <Hero profile={profile} introReady={introReady} />

                <DeferredMount id="a-propos">
                    <Suspense fallback={<SectionFallback />}>
                        <About profile={profile} timeline={timeline} />
                    </Suspense>
                </DeferredMount>

                <DeferredMount id="competences">
                    <Suspense fallback={<SectionFallback />}>
                        <Skills categories={skillCategories} />
                    </Suspense>
                </DeferredMount>

                <DeferredMount id="projets">
                    <Suspense fallback={<SectionFallback />}>
                        <Projects projects={projects} />
                    </Suspense>
                </DeferredMount>

                <DeferredMount id="services">
                    <Suspense fallback={<SectionFallback />}>
                        <Services services={services} profile={profile} />
                    </Suspense>
                </DeferredMount>

                <DeferredMount id="contact">
                    <Suspense fallback={<SectionFallback />}>
                        <Contact profile={profile} />
                    </Suspense>
                </DeferredMount>
            </main>

            <DeferredMount minHeight="40svh" rootMargin="400px">
                <Suspense fallback={null}>
                    <Footer profile={profile} />
                </Suspense>
            </DeferredMount>
        </div>
    );
}
