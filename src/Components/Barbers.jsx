import React from "react";
import { INSTAGRAM_URL } from "../links";
import "./Barbers.css";

const cloudinary = (path, width) =>
  `https://res.cloudinary.com/dqpatwz6c/image/upload/w_${width},f_auto,q_auto/${path}`;

const values = [
  {
    title: "Family First",
    text: "Junior grew up cherishing time in the barbershop with his father and brothers. That's the feeling the shop is built around: bring your dad, your son, your whole crew.",
  },
  {
    title: "Come Hang Out",
    text: "Say what's up, grab a seat, stay a while. No negative energy here, just good conversation and a vibe that's always on point.",
  },
  {
    title: "Every Generation",
    text: "From kids 12 and under to our seniors, everyone in the chair gets the same care and attention. Appointments and walk-ins welcome.",
  },
];

// Add a name to show it under that person's photo
const team = [
  { photo: "v1585082715/juniors/syrbsifmfjdtx8qm6myi.jpg", name: "" },
  { photo: "v1585082714/juniors/vzj4b8vfircqanfswyl5.jpg", name: "" },
  { photo: "v1585082714/juniors/nbj7p8w3wilmnduda6uy.jpg", name: "" },
];

const gallery = [
  { photo: "v1584590655/juniors/iltwtmu7sc1djpd30wxk.jpg", alt: "Junior cutting hair inside the shop, with a leather bench and sports on the TV", caption: "Inside the shop" },
  { photo: "v1584590665/juniors/v2psychoymbg0pqqaddm.jpg", alt: "Junior at work in front of the shop's wall of vintage signs", caption: "Old school, all the way" },
  { photo: "v1584593549/juniors/jxfnzay4mavyjhoqbjsq.jpg", alt: "Grid of haircuts by Juniors Barber Parlor", caption: "A few of our cuts" },
];

export default function Barbers() {
  return (
    <div className="page">
      <section className="hero barbers-hero">
        <span className="label">About the shop</span>
        <h1 className="hero__title">
          We are <span className="accent">family</span>
        </h1>
        <p className="hero__subtitle">I hire only the best.</p>
        <div className="hero__actions">
          <a className="button button--signal" href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">Check Out Our Cuts</a>
        </div>
      </section>

      <section className="section">
        <div className="container about-intro">
          <img
            className="about-intro__photo"
            src={cloudinary("v1585088753/juniors/tvhzllggpqopjlrm5imj.jpg", 900)}
            alt="Junior, owner of Juniors Barber Parlor"
            loading="lazy"
          />
          <div>
            <span className="label">01 — The Owner</span>
            <h2>Junior</h2>
            <p className="about-intro__lead">Passion, vision, perfection, consistency, convenience.</p>
            <p className="muted">
              We specialize in consistent, quality haircuts. When you make an appointment, you're paying for
              your convenience. (No wait time) We take pride in what we do. Our work speaks for itself!  That's what Juniors is all about: quality haircuts with quality time.  We guarantee you'll get your money's worth! Trust us!
            </p>
          </div>
        </div>
      </section>

      <section className="section section--bone">
        <div className="container">
          <span className="label">02 — The Crew</span>
          <h2>The family</h2>
          <div className="team">
            {team.map(({ photo, name }) => (
              <figure key={photo}>
                <img src={cloudinary(photo, 700)} alt={name || "Member of the Juniors Barber Parlor team"} loading="lazy" />
                {name && <figcaption>{name}</figcaption>}
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <span className="label">03 — The Code</span>
          <h2>The Juniors way</h2>
          <ol className="values">
            {values.map(({ title, text }, i) => (
              <li className="value" key={title}>
                <span className="value__number">0{i + 1}</span>
                <h3>{title}</h3>
                <p className="muted">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section--ink-2">
        <div className="container">
          <div className="about-gallery">
            {gallery.map(({ photo, alt, caption }) => (
              <figure key={photo}>
                <img src={cloudinary(photo, 900)} alt={alt} loading="lazy" />
                <figcaption>{caption}</figcaption>
              </figure>
            ))}
          </div>
          <a className="button" href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">See More on Instagram</a>
        </div>
      </section>
    </div>
  );
}
