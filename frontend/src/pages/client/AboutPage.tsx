import React from 'react';

const AboutPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-light-bg dark:bg-dark-bg py-12 md:py-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h1 className="text-3xl md:text-4xl font-display font-bold text-light-text dark:text-dark-text mb-3">About MMEMME</h1>
          <p className="text-lg text-muted">Handmade fashion, thoughtfully designed and responsibly crafted.</p>
        </div>

        <div className="bg-white dark:bg-black rounded-2xl p-8 space-y-6">
          <section>
            <h2 className="text-xl font-semibold text-light-text dark:text-dark-text mb-2">Our Story</h2>
            <p className="text-muted">
              MMEMME began with a simple belief: clothing should celebrate individuality and last beyond seasons.
              We partner with skilled artisans to craft small-batch pieces using responsibly sourced materials.
              Every item is made with care, designed to be worn, loved, and cherished.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-light-text dark:text-dark-text mb-2">What We Value</h2>
            <ul className="list-disc pl-6 space-y-2 text-muted">
              <li>Craftsmanship over mass production</li>
              <li>Quality materials and timeless design</li>
              <li>Fair partnerships and ethical practices</li>
              <li>Inclusivity in sizing and representation</li>
              <li>Sustainability from sourcing to packaging</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-light-text dark:text-dark-text mb-2">The Team</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {[{ name: 'M. Founder', role: 'Creative Director' }, { name: 'A. Maker', role: 'Lead Artisan' }, { name: 'T. Partner', role: 'Operations' }].map((m, i) => (
                <div key={i} className="text-center">
                  <div className="w-28 h-28 mx-auto rounded-full bg-gradient-to-br from-primary-400 to-rose-400" />
                  <p className="mt-3 font-semibold text-light-text dark:text-dark-text">{m.name}</p>
                  <p className="text-sm text-muted">{m.role}</p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-light-text dark:text-dark-text mb-2">Visit Us</h2>
            <p className="text-muted">We are based in Cape Town, and ship worldwide.</p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
