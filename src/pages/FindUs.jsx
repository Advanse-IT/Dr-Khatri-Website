import { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import SvgIcons from '../components/SvgIcons.jsx';
import Header from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';
import MobileBottomBar from '../components/MobileBottomBar.jsx';
import DirectionsPicker from '../components/DirectionsPicker.jsx';
import CookieConsent from '../components/CookieConsent.jsx';
import useSiteEffects from '../hooks/useSiteEffects.js';
import { NEW_LOCATION, NEW_PHONE, NEW_HOURS } from '../config/relocation.js';

const googleMaps = `https://maps.google.com/?q=${encodeURIComponent(NEW_LOCATION.mapDirectionsQuery)}`;
const appleMaps = `https://maps.apple.com/?q=${encodeURIComponent(NEW_LOCATION.name)}&address=${encodeURIComponent(NEW_LOCATION.addressLine)}`;

const facts = [
  { icon: '#ic-pin', label: 'Address', value: '100 Bundall Rd, Bundall' },
  { icon: '#ic-pin', label: 'Second entrance', value: '67 Upton St, Bundall' },
  { icon: '#ic-hospital', label: 'Parking', value: 'Ground level' },
  { icon: '#ic-care', label: 'Our rooms', value: 'Level 1 · Nuevo Medical' },
  { icon: '#ic-clock', label: 'Hours', value: 'Mon–Fri, 7:30 am – 5:00 pm' },
];

const steps = [
  { t: 'Look for the building, not a number', d: 'The building has no street number on it. It is a very large, light grey building (formerly Masters) with Nick Scali, Kitchen Warehouse, Goodlife Health Clubs and Nuevo Medical signs.' },
  { t: 'Enter from Bundall Rd or Upton St', d: 'The building has two street frontages. You can drive in from 100 Bundall Rd or from 67 Upton St.' },
  { t: 'Park on the ground level', d: 'Parking is on the ground level, under the building. Follow the blue "P" sign.' },
  { t: 'Go up to Level 1', d: 'Take the escalator or either of the two lifts to Level 1.' },
  { t: 'Nuevo Medical, Level 1', d: 'Dr Khatri’s consulting rooms are at Nuevo Medical on Level 1. Please bring your GP referral.' },
];

const photos = [
  { src: '/images/find-us-bundall-rd.jpg', alt: 'Corner of the building as you approach along Bundall Road, showing the Nuevo Medical, Kitchen Warehouse and Goodlife signs and the blue P car park sign', cap: 'Approaching along Bundall Rd: look for the Nuevo Medical and Kitchen Warehouse signs, and the blue "P" sign for parking.' },
  { src: '/images/find-us-upton-st-building.jpg', alt: 'The Upton Street side of the building with the Nick Scali, Nuevo Medical, Goodlife and Kitchen Warehouse signs', cap: 'The Upton St side of the building. Nuevo Medical is signed above the entrance.' },
  { src: '/images/find-us-upton-st-car-park.jpg', alt: 'Footpath and car park entrance on Upton Street next to Beaumont Tiles', cap: 'The car park entrance from Upton St (67 Upton St), next to Beaumont Tiles.' },
];

const schema = {
  '@context': 'https://schema.org',
  '@type': 'MedicalClinic',
  name: 'Dr Shailesh Khatri – Cardiologist (Nuevo Medical Bundall)',
  url: 'https://drskhatri.com.au/find-us',
  telephone: NEW_PHONE.display,
  medicalSpecialty: 'Cardiovascular',
  address: {
    '@type': 'PostalAddress',
    streetAddress: NEW_LOCATION.streetAddress + ', ' + NEW_LOCATION.level,
    addressLocality: NEW_LOCATION.addressLocality,
    addressRegion: NEW_LOCATION.addressRegion,
    postalCode: NEW_LOCATION.postalCode,
    addressCountry: 'AU',
  },
  openingHoursSpecification: [{
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: NEW_HOURS.days,
    opens: NEW_HOURS.opens,
    closes: NEW_HOURS.closes,
  }],
  hasMap: googleMaps,
  amenityFeature: [
    { '@type': 'LocationFeatureSpecification', name: 'Ground level parking', value: true },
    { '@type': 'LocationFeatureSpecification', name: 'Lifts and escalator to Level 1', value: true },
  ],
};

const card = { background: '#fff', border: '1px solid var(--border)', borderRadius: 8, padding: 24 };
const lbl = { fontSize: '.68rem', fontWeight: 700, letterSpacing: '.1em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: 6 };

export default function FindUs() {
  useSiteEffects();

  useEffect(() => {
    window.scrollTo(0, 0);
    // No dark hero behind the nav on this page — keep it solid at all times.
    const nav = document.getElementById('nav');
    const forceNavSolid = () => nav?.classList.add('up');
    forceNavSolid();
    window.addEventListener('scroll', forceNavSolid, { passive: true });
    return () => window.removeEventListener('scroll', forceNavSolid);
  }, []);

  return (
    <>
      <Helmet>
        <title>How to Find Us | Nuevo Medical Bundall | Dr Shailesh Khatri</title>
        <meta name="description" content="Step-by-step directions to Dr Shailesh Khatri's consulting rooms at Nuevo Medical, Level 1, 100 Bundall Rd, Bundall. Enter from Bundall Rd or 67 Upton St. Ground level parking, escalator and lifts." />
        <meta property="og:title" content="How to Find Us | Dr Shailesh Khatri | Bundall" />
        <meta property="og:url" content="https://drskhatri.com.au/find-us" />
        <link rel="canonical" href="https://drskhatri.com.au/find-us" />
        <script type="application/ld+json">{JSON.stringify(schema)}</script>
      </Helmet>
      <SvgIcons />
      <Header />
      <main style={{ background: 'var(--bg)' }}>
        <div className="wrap" style={{ maxWidth: 860, padding: '150px 28px 90px' }}>
          <div className="kicker">Find Us</div>
          <h1 style={{ fontSize: 'clamp(2rem,4vw,2.7rem)', fontWeight: 800, color: 'var(--navy)', lineHeight: 1.12, letterSpacing: '-.03em', marginBottom: 20 }}>
            How to Find Dr Khatri at Bundall
          </h1>
          <p className="sec-lead" style={{ marginBottom: 28 }}>
            Dr Khatri consults at <strong>Nuevo Medical, Level 1</strong>, 100 Bundall Rd, Bundall.
            The building is very large and <strong>doesn&rsquo;t display a street number</strong>, so use
            the landmarks and photos below. It can be entered from <strong>Bundall Rd</strong> or <strong>67 Upton St</strong>.
          </p>

          <div className="fu-facts">
            {facts.map((f) => (
              <div key={f.label} style={{ ...card, padding: '16px 18px' }}>
                <svg aria-hidden="true" style={{ width: 22, height: 22, color: 'var(--gold)', marginBottom: 8 }}><use href={f.icon} /></svg>
                <div style={{ ...lbl, marginBottom: 2 }}>{f.label}</div>
                <div style={{ fontWeight: 700, color: 'var(--navy)', fontSize: '.95rem', lineHeight: 1.35 }}>{f.value}</div>
              </div>
            ))}
          </div>

          <div className="fu-btns">
            <a className="map-cta" href={googleMaps} rel="noopener" target="_blank">
              <svg aria-hidden="true" style={{ width: 16, height: 16, flexShrink: 0 }}><use href="#ic-pin" /></svg>
              Directions — Google Maps
            </a>
            <a className="map-cta" href={appleMaps} rel="noopener" target="_blank">
              <svg aria-hidden="true" style={{ width: 16, height: 16, flexShrink: 0 }}><use href="#ic-pin" /></svg>
              Directions — Apple Maps
            </a>
            <a className="map-cta" href={`tel:${NEW_PHONE.tel}`}>
              <svg aria-hidden="true" style={{ width: 16, height: 16, flexShrink: 0 }}><use href="#ic-phone" /></svg>
              Call {NEW_PHONE.display}
            </a>
          </div>
          <p style={{ color: 'var(--text2)', fontSize: '.9rem', marginTop: 12 }}>Consulting rooms open {NEW_HOURS.display}. For a cardiac emergency, call <strong>000</strong>.</p>

          <h2 style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--navy)', margin: '44px 0 16px' }}>Getting here, step by step</h2>
          <ol className="fu-steps">
            {steps.map((s, i) => (
              <li key={s.t}>
                <span className="fu-num">{i + 1}</span>
                <div>
                  <p style={{ fontWeight: 700, color: 'var(--navy)', marginBottom: 2 }}>{s.t}</p>
                  <p style={{ color: 'var(--text2)', fontSize: '.93rem', lineHeight: 1.6 }}>{s.d}</p>
                </div>
              </li>
            ))}
          </ol>

          <div style={{ background: '#fff', border: '2px solid var(--gold)', borderRadius: 8, padding: '16px 20px', margin: '24px 0 0' }}>
            <p style={{ color: 'var(--navy)', fontWeight: 700, marginBottom: 4, fontSize: '.95rem' }}>Getting to Level 1</p>
            <p style={{ color: 'var(--text2)', fontSize: '.92rem', lineHeight: 1.6 }}>
              From the ground-level car park, there is an escalator and two lifts to Level 1. If you can&rsquo;t use the escalator, please use a lift.
            </p>
          </div>

          <h2 style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--navy)', margin: '44px 0 16px' }}>What it looks like</h2>
          <div className="fu-photos">
            {photos.map((p) => (
              <figure key={p.src} style={{ margin: 0 }}>
                <img src={p.src} alt={p.alt} width="1200" height="900" loading="lazy" style={{ width: '100%', height: 'auto', borderRadius: 8, border: '1px solid var(--border)', display: 'block' }} />
                <figcaption style={{ color: 'var(--text2)', fontSize: '.88rem', lineHeight: 1.5, marginTop: 8 }}>{p.cap}</figcaption>
              </figure>
            ))}
          </div>

          <div className="map-block" style={{ marginTop: 44 }}>
            <div className="map-lbl">{NEW_LOCATION.name} · Level 1 · Consulting Rooms</div>
            <div className="map-box">
              <iframe
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                src={`https://www.google.com/maps?q=${encodeURIComponent(NEW_LOCATION.mapEmbedQuery)}&z=17&output=embed`}
                title={`${NEW_LOCATION.name} map`}
              />
            </div>
          </div>

          <p className="map-note" style={{ marginTop: 28 }}>
            Looking for a hospital? Dr Khatri&rsquo;s procedures are at John Flynn Private Hospital (Tugun) and Pindara Private Hospital (Benowa).{' '}
            <a href="/contact" style={{ color: 'var(--navy2)', fontWeight: 700 }}>See all locations →</a>
          </p>
        </div>
      </main>
      <Footer />
      <MobileBottomBar />
      <DirectionsPicker />
      <CookieConsent />
    </>
  );
}
