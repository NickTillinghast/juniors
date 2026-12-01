import React from "react";
import { FaFacebookF, FaInstagram, FaYelp } from "react-icons/fa";
import SampleButton, { BOOKING_MESSAGE, SOCIAL_MESSAGE } from "./SampleButton";
import { ADDRESS, PHONE } from "../links";
import "./Footer.css";

const hours = [
  ["Sunday", "Closed"],
  ["Monday", "Closed"],
  ["Tuesday", "9am–6pm"],
  ["Wednesday", "9am–6pm"],
  ["Thursday", "9am–6pm"],
  ["Friday", "9am–6pm"],
  ["Saturday", "8am–4pm"],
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
          <p className="muted">Northwest side of 7th Ave and Missouri</p>
        </div>
        <div className="footer-info">
          <span className="label">Contact</span>
          <p><a className="footer-link" href={PHONE.href}>{PHONE.label}</a></p>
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

      <div className="footer-wordmark" aria-hidden="true">Junior's</div>
    </footer>
  );
}
