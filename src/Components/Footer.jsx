import React from "react";
import { FaFacebookF, FaInstagram, FaYelp } from "react-icons/fa";
import { ADDRESS, BOOKING_URL, FACEBOOK_URL, INSTAGRAM_URL, PHONE, YELP_URL } from "../links";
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
      <a className="footer-cta" href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
        <span className="footer-cta__text">Book your chair</span>
        <span className="footer-cta__arrow" aria-hidden="true">→</span>
      </a>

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
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" aria-label="Instagram"><FaInstagram /></a>
            <a href={FACEBOOK_URL} target="_blank" rel="noopener noreferrer" aria-label="Facebook"><FaFacebookF /></a>
            <a href={YELP_URL} target="_blank" rel="noopener noreferrer" aria-label="Yelp reviews"><FaYelp /></a>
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
