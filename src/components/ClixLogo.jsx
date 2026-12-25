import React from 'react';
import logoOnDark from '../assets/clix-gps-logo.svg';
import logoOnLight from '../assets/clix-gps-logo-light.svg';

// The CLIX GPS logo (a pin with a navigation arrow and the wordmark). `light` is for light backgrounds
// (dark lettering); the default has white lettering for the dark theme. `width` is the width of the whole logo.
const RATIO = 521 / 120;

export default function ClixLogo({ width = 150, light = false, style }) {
  return (
    <img
      src={light ? logoOnLight : logoOnDark}
      alt="CLIX GPS"
      width={width}
      height={Math.round(width / RATIO)}
      style={{ display: 'block', width, height: 'auto', flexShrink: 0, ...style }}
    />
  );
}
