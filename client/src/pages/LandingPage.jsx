import React from 'react';
import { Link } from 'react-router-dom';

const capabilities = [
    {
        title: 'Leaf disease check',
        body: 'Upload a photo of a leaf and get the model’s predicted disease with a short care note. It is a prediction, not a diagnosis. Accuracy on field photos has not been measured yet.',
    },
    {
        title: 'Soil readings',
        body: 'Shows nitrogen, phosphorus, potassium, pH, moisture and temperature when a sensor sends them. If no sensor is connected, the page says so instead of showing numbers.',
    },
    {
        title: 'Farming questions',
        body: 'Ask the assistant a question about your crop. It only works when the server has a chat API key configured.',
    },
];

const LandingPage = () => (
    <div className="min-h-screen bg-background-light text-text-main">
        <header className="border-b border-border-light">
            <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-4">
                <Link to="/" className="font-display text-xl font-semibold">Agri-Lo</Link>
                <nav className="flex items-center gap-3 text-sm">
                    <Link to="/auth" className="px-3 py-2 hover:underline">Sign in</Link>
                    <Link to="/auth" className="rounded bg-primary px-4 py-2 font-semibold text-white hover:bg-primary-dark">Create account</Link>
                </nav>
            </div>
        </header>

        <main className="mx-auto max-w-5xl px-5">
            <section className="py-16 md:py-24">
                <h1 className="max-w-3xl font-display text-4xl font-semibold leading-tight md:text-5xl">
                    Check crop leaves and read soil data in one place.
                </h1>
                <p className="mt-5 max-w-xl text-lg text-text-light">
                    Agri-Lo is a small project to try a plant disease model and a soil sensor feed in one app.
                    It is an early build, and parts of it are still being tested.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                    <Link to="/auth" className="rounded bg-primary px-5 py-3 font-semibold text-white hover:bg-primary-dark">
                        Start with a leaf photo
                    </Link>
                    <a
                        href="https://github.com/DivyankLosse/AgriLO"
                        className="rounded border border-border-light bg-surface-light px-5 py-3 font-semibold hover:border-primary"
                    >
                        Read the code
                    </a>
                </div>
            </section>

            <section className="border-t border-border-light py-12">
                <h2 className="font-display text-2xl font-semibold">What works</h2>
                <ul className="mt-8 grid gap-6 md:grid-cols-3">
                    {capabilities.map((item) => (
                        <li key={item.title} className="rounded border border-border-light bg-surface-light p-6">
                            <h3 className="font-display text-lg font-semibold">{item.title}</h3>
                            <p className="mt-3 text-sm leading-relaxed text-text-light">{item.body}</p>
                        </li>
                    ))}
                </ul>
            </section>

            <section className="border-t border-border-light py-12 text-sm text-text-light">
                <p>
                    Open source under the MIT license. The backend runs on FastAPI and the frontend on React and Vite.
                    Setup steps are in the repository README.
                </p>
            </section>
        </main>
    </div>
);

export default LandingPage;
