import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const PRELOADER_MS = 650;

const prefersReducedMotion = () =>
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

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

const LandingPage = () => {
    const [preloading, setPreloading] = useState(() => !prefersReducedMotion());

    useEffect(() => {
        if (!preloading) return undefined;
        const timer = setTimeout(() => setPreloading(false), PRELOADER_MS);
        return () => clearTimeout(timer);
    }, [preloading]);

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

            <header className="hero-reveal flex items-center justify-between px-6 py-6 md:px-12" style={{ '--reveal-delay': '0.05s' }}>
                <Link to="/" className="font-display text-xl font-semibold tracking-tight">Agri-Lo</Link>
                <nav className="flex items-center gap-6 text-sm font-medium">
                    <Link to="/auth" className="hover:underline underline-offset-4">Sign in</Link>
                    <Link to="/auth" className="rounded-sm bg-primary px-4 py-2 text-white hover:bg-primary-dark">Create account</Link>
                </nav>
            </header>

            <main className="flex min-h-[calc(100svh-6rem)] flex-col justify-between gap-12 px-6 pb-12 pt-16 md:px-12 md:pb-16">
                <h1
                    className="hero-reveal max-w-5xl font-display text-display font-semibold"
                    style={{ '--reveal-delay': '0.15s' }}
                >
                    Check crop leaves. Read the soil.
                </h1>

                <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
                    <p
                        className="hero-reveal max-w-md text-lead text-text-light"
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
            </main>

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
                Open source under the MIT license.{' '}
                <a href="https://github.com/DivyankLosse/AgriLO" className="underline underline-offset-4 hover:text-text-main">
                    Read the code
                </a>
            </footer>
        </div>
    );
};

export default LandingPage;
