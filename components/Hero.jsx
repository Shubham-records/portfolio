'use client';

import { useState } from 'react';

const erpSteps = ['Quotation', 'Sales order', 'Project', 'Installation', 'Commission', 'Invoice'];

export default function Hero() {
  const [view, setView] = useState('portrait');

  const topic = (id, href, label) => (
    <a
      href={href}
      className="topic"
      onMouseEnter={() => setView(id)}
      onMouseLeave={() => setView('portrait')}
      onFocus={() => setView(id)}
      onBlur={() => setView('portrait')}
    >
      {label}
    </a>
  );

  const layer = (id) => `layer${view === id ? ' is-on' : ''}`;

  return (
    <section className="hero wrap">
      <h1>
        Shubham Kumar Pal builds {topic('erp', '#experience', 'ERP systems')},{' '}
        {topic('saas', '#eztrack', 'SaaS products')} and {topic('web', '#hypecia', 'animated websites')}.
      </h1>

      <div className="hero-row">
        <div className="hero-text">
          <p>
            I’m a full stack developer at Odiware in Bhubaneswar, India. Most of my work is in Odoo,
            where I take a system from the first client conversation to the day people start using it.
          </p>
          <p>I also design and build my own software and websites, from the first sketch to hosting.</p>
        </div>

        <div className="frame">
          <img
            className={layer('portrait')}
            src="/work/portrait.webp"
            alt="Portrait of Shubham Kumar Pal"
            width="1440"
            height="1080"
            fetchPriority="high"
          />
          <div className={`${layer('erp')} erp`} aria-hidden="true">
            {erpSteps.map((step) => (
              <span key={step}>{step}</span>
            ))}
          </div>
          <img className={layer('saas')} src="/work/eztrack.webp" alt="" width="1440" height="1080" />
          <img className={layer('web')} src="/work/hypecia.webp" alt="" width="1440" height="1080" />
        </div>
      </div>
    </section>
  );
}
