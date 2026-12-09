import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const PRELOADER_MS = 650;
const IMAGE_HOLD_MS = 8000;

const heroMedia = [
    {
        kind: 'video',
        src: '/media/harvest-combine-1.mp4',
        poster: '/media/harvest-combine-1-poster.jpg',
        alt: 'Aerial view of a red combine harvester cutting a wheat field',
    },
    {
        kind: 'image',
        src: '/media/field-crop-rowell-farm.jpg',
        alt: 'Green crop field with tractor tracks under a cloudy sky',
    },
    {
        kind: 'video',
        src: '/media/harvest-combine-2.mp4',
        poster: '/media/harvest-combine-2-poster.jpg',
        alt: 'Combine harvester working across a golden wheat field',
    },
];

const capabilities = [
    {
        title: 'Leaf disease check',
        body: 'Upload a leaf photo and get the model’s predicted disease with a short care note. It is a prediction, not a diagnosis. Accuracy on field photos has not been measured yet.',
    },
    {
        title: 'Soil readings',
        body: 'Shows nitrogen, phosphorus, potassium, pH, moisture and temperature when a sensor sends them. With no sensor connected, the page says so.',
    },
    {
        title: 'Farming questions',
        body: 'Ask the assistant about your crop. It works only when the server has a chat API key set.',
    },
];

const prefersReducedMotion = () =>
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const HeroMedia = ({ item, onDone, reduced }) => {
    if (item.kind === 'image' || reduced) {
        return (
            <img
                src={item.kind === 'image' ? item.src : item.poster}
                alt={item.alt}
                className="media-fade absolute inset-0 h-full w-full object-cover"
            />
        );
    }
    return (
        <video
            src={item.src}
            poster={item.poster}
            aria-label={item.alt}
            className="media-fade absolute inset-0 h-full w-full object-cover"
            autoPlay
            muted
            playsInline
            onEnded={onDone}
        />
    );
};

const LandingPage = () => {
    const [preloading, setPreloading] = useState(() => !prefersReducedMotion());
    const [reduced] = useState(prefersReducedMotion);
    const [mediaIndex, setMediaIndex] = useState(0);

    const current = heroMedia[mediaIndex];
    const advance = () => setMediaIndex((i) => (i + 1) % heroMedia.length);

    useEffect(() => {
        if (!preloading) return undefined;
        const timer = setTimeout(() => setPreloading(false), PRELOADER_MS);
        return () => clearTimeout(timer);
    }, [preloading]);

    useEffect(() => {
        if (reduced || current.kind !== 'image') return undefined;
        const timer = setTimeout(() => setMediaIndex((i) => (i + 1) % heroMedia.length), IMAGE_HOLD_MS);
        return () => clearTimeout(timer);
    }, [current, reduced]);

    return (
        <div className={`min-h-screen bg-background-light text-text-main ${preloading ? 'is-preloading' : ''}`}>
            {preloading && (
                <div
                    aria-hidden="true"
                    className="fixed inset-0 z-50 flex items-center justify-center bg-background-light"
                >
                    <span className="font-display text-2xl font-semibold tracking-tight">Agri-Lo</span>
                </div>
            )}

            <section className="relative isolate min-h-[100svh] overflow-hidden bg-text-main text-background-light">
                <div key={mediaIndex} className="absolute inset-0 -z-10">
                    <HeroMedia item={current} onDone={advance} reduced={reduced} />
                </div>
                <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-b from-text-main/70 via-text-main/40 to-text-main/85" />

                <header className="hero-reveal flex items-center justify-between px-6 py-6 md:px-12" style={{ '--reveal-delay': '0.05s' }}>
                    <Link to="/" className="font-display text-xl font-semibold tracking-tight">Agri-Lo</Link>
                    <nav className="flex items-center gap-6 text-sm font-medium">
                        <Link to="/auth" className="hover:underline underline-offset-4">Sign in</Link>
                        <Link to="/auth" className="rounded-sm bg-primary px-4 py-2 text-white hover:bg-primary-dark">Create account</Link>
                    </nav>
                </header>

                <div className="flex min-h-[calc(100svh-6rem)] flex-col justify-between gap-12 px-6 pb-12 pt-16 md:px-12 md:pb-16">
                    <h1
                        className="hero-reveal max-w-5xl font-display text-display font-semibold"
                        style={{ '--reveal-delay': '0.15s' }}
                    >
                        Check crop leaves. Read the soil.
                    </h1>

                    <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
                        <p
                            className="hero-reveal max-w-md text-lead text-background-light/90"
                            style={{ '--reveal-delay': '0.3s' }}
                        >
                            Agri-Lo is a small app that predicts leaf diseases from a photo and shows readings from a soil sensor.
                            It is an early build, and parts of it are still being tested.
                        </p>
                        <Link
                            to="/auth"
                            className="hero-reveal inline-flex items-center justify-center rounded-sm bg-primary px-6 py-4 text-body font-semibold text-white hover:bg-primary-dark md:shrink-0"
                            style={{ '--reveal-delay': '0.45s' }}
                        >
                            Start with a leaf photo
                        </Link>
                    </div>
                </div>
            </section>

            <section className="border-t border-border-light px-6 py-16 md:px-12">
                <h2 className="font-display text-lead font-semibold">What works</h2>
                <ul className="mt-8 grid gap-10 md:grid-cols-3">
                    {capabilities.map((item) => (
                        <li key={item.title}>
                            <h3 className="font-display text-lead font-semibold">{item.title}</h3>
                            <p className="mt-3 text-body text-text-light">{item.body}</p>
                        </li>
                    ))}
                </ul>
            </section>

            <footer className="border-t border-border-light px-6 py-8 text-body text-text-light md:px-12">
                <p>
                    Open source under the MIT license.{' '}
                    <a href="https://github.com/DivyankLosse/AgriLO" className="underline underline-offset-4 hover:text-text-main">
                        Read the code
                    </a>
                </p>
                <p className="mt-4 text-sm">
                    Hero media: photo “Bacton Green, Rowell Farm, Crop” by Michael Garlick, CC BY-SA 2.0, via Wikimedia Commons.
                    Harvest videos by USDAgov, public domain, via Wikimedia Commons. Full credits in media/CREDITS.txt.
                </p>
            </footer>
        </div>
    );
};

export default LandingPage;
