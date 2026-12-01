import React from "react";
import SampleButton, { BOOKING_MESSAGE } from "./SampleButton";
import "./Services.css";

// Sample site: prices aren't listed, so nothing here can be taken as a real quote
const services = [
  "Haircut",
  "Haircut and Beard",
  "Beard Trim",
  "Haircut 12 and Younger",
  "Seniors",
  "Eyebrows",
  "Nose and Ear Waxing",
  "Black Mask",
];

export default function Services() {
  return (
    <div className="page">
      <section className="hero services-hero">
        <span className="label">Services & Pricing</span>
        <h1 className="hero__title">
          The <span className="accent">menu</span>
        </h1>
        <p className="hero__subtitle">We stand by our quality of work.</p>
        <div className="hero__actions">
          <SampleButton message={BOOKING_MESSAGE} className="button button--signal">Book With Us</SampleButton>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <span className="label">01 — Haircuts & Shaves</span>
          <ul className="menu-board">
            {services.map((name) => (
              <li className="menu-board__row" key={name}>
                <span className="menu-board__name">{name}</span>
                <span className="menu-board__price">Market price</span>
              </li>
            ))}
          </ul>
          <div className="house-call">
            <span className="house-call__title">House Calls</span>
            <span className="muted">By reservation only</span>
            <span className="house-call__price">Market price</span>
          </div>
        </div>
      </section>

      <section className="section section--bone">
        <div className="container split split--top">
          <div>
            <span className="label">02 — Before you come in</span>
            <h2>Appointments</h2>
          </div>
          <div className="policies">
            <div>
              <h3>Book ahead or walk in</h3>
              <p className="muted">We know that life can be busy so we welcome appointments by phone for those who like to plan.  We also know that sometimes you get the idea of getting a cut on the fly so Juniors Barber Parlor also welcomes walk-in customers.</p>
            </div>
            <div>
              <h3>Appointment policies</h3>
              <p className="muted">We request 24-hour notice to cancel or reschedule your appointment.
                If you no-call/no-show for your appointment, the full cost of services is required.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
