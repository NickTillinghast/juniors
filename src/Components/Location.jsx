import React from "react";
import SampleButton, { SOCIAL_MESSAGE } from "./SampleButton";
import { ADDRESS, PHONE } from "../links";
import "./Location.css";

export default function Location() {
  return (
    <div className="page">
      <section className="hero location-hero">
        <span className="label">Find us</span>
        <h1 className="hero__title">
          Midtown <span className="accent">Phoenix</span>
        </h1>
        <p className="hero__subtitle">Right in the heart of Midtown.</p>
      </section>

      <section className="section">
        <div className="container location">
          <dl className="location__details">
            <div>
              <dt className="label">Address</dt>
              <dd>{ADDRESS}</dd>
            </div>
            <div>
              <dt className="label">Phone</dt>
              <dd>{PHONE}</dd>
            </div>
            <div>
              <dt className="label">Connect with us</dt>
              <dd><SampleButton className="link-button" message={SOCIAL_MESSAGE}>@juniorsbarberparlor</SampleButton></dd>
            </div>
          </dl>
          <iframe
            className="location__map"
            title="Map of Midtown Phoenix"
            src="https://maps.google.com/maps?q=Midtown%2C%20Phoenix%2C%20AZ&z=13&output=embed"
            loading="lazy"
          />
        </div>
      </section>
    </div>
  );
}
