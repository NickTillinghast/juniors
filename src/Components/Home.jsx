import React from "react";
import { Link } from "react-router-dom";

import Ticker from "./Ticker";
import SampleButton, { BOOKING_MESSAGE } from "./SampleButton";
import "./Home.css";

const cloudinary = (path, width) =>
  `https://res.cloudinary.com/dqpatwz6c/image/upload/w_${width},f_auto,q_auto/${path}`;

const specialties = ["Pompadours", "Flat Tops", "Executive Contours", "Hot Towel Shaves", "Beard Trims", "Walk-ins Welcome"];

export default function Home() {
  return (
    <div className="page">
      <section className="hero home-hero">
        <span className="label">Midtown Phoenix — Est. 2016</span>
        <h1 className="hero__title">
          Junior's Barber <span className="accent">Parlor</span>
        </h1>
        <p className="hero__subtitle">Traditional men's haircuts, hot towel shaves and beard trims, done the old school way.</p>
        <div className="hero__actions">
          <SampleButton message={BOOKING_MESSAGE} className="button button--signal">Book Now</SampleButton>
          <Link className="button" to="/Services">See Services</Link>
        </div>
      </section>

      <Ticker items={specialties} />

      <section className="section">
        <div className="container split">
          <div>
            <span className="label">01 — The Shop</span>
            <h2>Specializing in traditional men's haircuts</h2>
          </div>
          <p className="split__body muted">
            Juniors is a classic barbershop midtown in Phoenix, specializing in traditional men's haircuts such as pompadours, flat tops, and executive contours. We also offer hot towel shaves, beard trims, and carry premium grooming products for all of your needs.
          </p>
        </div>
      </section>

      <section className="section section--bone">
        <div className="container home-story">
          <div className="home-story__photos">
            <img className="home-story__photo home-story__photo--back" src={cloudinary("v1584590652/juniors/nwkzuve0xar5mlzzejje.jpg", 900)} alt="Junior giving a haircut" loading="lazy" />
            <img className="home-story__photo home-story__photo--front" src={cloudinary("v1584590661/juniors/ireeuaprkby3ovaynzdm.jpg", 900)} alt="Junior giving a beard trim" loading="lazy" />
          </div>
          <div>
            <span className="label">02 — The Barber</span>
            <h2>Meet Junior</h2>
            <blockquote className="pull-quote">"I knew I wanted to cut hair and I went for it."</blockquote>
            <div className="muted">
              <p>When I first walked into a barbershop at a young age the atmosphere instantly grabbed my attention.  Growing up I wasn't always able to get a haircut, but this allowed me to cherish the moments spent in the barbershop with my father and brothers.  It also motivated me to learn how to cut my own hair.  Some people decide they want to go to a barber school and others just have it in them and are self-taught.  I knew I wanted to cut hair and I went for it.</p>
              <p>2016 was the year I opened Juniors Barber Parlor, when that happened I really had no idea what I was doing but I just knew it was my time.  I knew what I envisioned could come to reality, hard work pays off.  Now going on 4 years I'm glad I took that step forward, I love what I do and I'm proud of what I've done for my family and me.  My shop consists of great cuts, great customer service, and great professionalism.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--ink-2">
        <div className="container">
          <div className="split">
            <div>
              <span className="label">03 — The Vibe</span>
              <h2>Funky old school vibe</h2>
            </div>
            <p className="split__body muted">My team and I are very grateful for the continuous support!  Come by the shop, get a cut!  Say what's up or just hang out...  We're a dope shop, we don't like negative energy, that's why our shop's vibe is always on point!  ... Jr...</p>
          </div>
          <div className="home-video">
            <iframe
              title="Junior's Barber Parlor in Phoenix Arizona"
              src="https://www.youtube.com/embed/ZzAiLtsXbOE"
              loading="lazy"
              allowFullScreen
            />
          </div>
          <p className="home-tagline">It's not just great cuts, it's a great <span className="accent">experience</span></p>
        </div>
      </section>
    </div>
  );
}
