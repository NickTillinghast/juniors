import React from "react";

// Items render twice so the strip can loop seamlessly at -50%
export default function Ticker({ items }) {
  return (
    <div className="ticker" role="marquee" aria-label={items.join(", ")}>
      <div className="ticker__track" aria-hidden="true">
        {[...items, ...items].map((item, i) => (
          <span className="ticker__item" key={i}>
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
