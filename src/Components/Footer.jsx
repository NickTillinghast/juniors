import React from "react";
import { FaFacebookF, FaInstagram, FaYelp } from "react-icons/fa";
import SampleButton, { BOOKING_MESSAGE, SOCIAL_MESSAGE } from "./SampleButton";
import { ADDRESS, PHONE } from "../links";
import "./Footer.css";

// Placeholder hours for the sample site, not the shop's real schedule
const hours = [
  ["Mon – Fri", "9am–5pm"],
  ["Saturday", "10am–4pm"],
  ["Sunday", "Closed"],
];

export default function Footer() {
  return (
    <footer className="footer">
      <SampleButton message={BOOKING_MESSAGE} className="footer-cta">
        <span className="footer-cta__text">Book your chair</span>
        <span className="footer-cta__arrow" aria-hidden="true">→</span>
      </SampleButton>

      <div className="footer-main">
        <div className="footer-info">
          <span className="label">Visit</span>
          <p>Juniors Barber Parlor</p>
          <p>{ADDRESS}</p>
        </div>
        <div className="footer-info">
          <span className="label">Contact</span>
          <p>{PHONE}</p>
          <div className="social-links">
            <SampleButton className="link-button" message={SOCIAL_MESSAGE} ariaLabel="Instagram"><FaInstagram /></SampleButton>
            <SampleButton className="link-button" message={SOCIAL_MESSAGE} ariaLabel="Facebook"><FaFacebookF /></SampleButton>
            <SampleButton className="link-button" message={SOCIAL_MESSAGE} ariaLabel="Yelp reviews"><FaYelp /></SampleButton>
          </div>
        </div>
        <div className="footer-info">
          <span className="label">Hours</span>
          <dl className="hours">
            {hours.map(([day, time]) => (
              <React.Fragment key={day}>
                <dt>{day}</dt>
                <dd className={time === "Closed" ? "muted" : undefined}>{time}</dd>
              </React.Fragment>
            ))}
          </dl>
        </div>
      </div>

      <p className="footer-note">Sample site — the address, phone number, hours and booking are placeholders.</p>

      <div className="footer-wordmark" aria-hidden="true">Junior's</div>
    </footer>
  );
}
