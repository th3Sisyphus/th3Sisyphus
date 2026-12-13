/**
 * Post-processes Satori SVG output to inject dark bento backdrops,
 * subtle architectural grids, aurora gradients, and CSS @keyframes animations.
 * GitHub safely renders inline <style> animations inside <img src="*.svg">.
 */

function buildBackdrop(variant, width, height, id) {
  const r = variant === "pill" ? 12 : 16;

  if (variant === "hero") {
    return `
  <defs>
    <clipPath id="clip-${id}">
      <rect width="${width}" height="${height}" rx="${r}" />
    </clipPath>
    <linearGradient id="bg-${id}" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0d0f14" />
      <stop offset="55%" stop-color="#11141b" />
      <stop offset="100%" stop-color="#0b0c10" />
    </linearGradient>
    <radialGradient id="glow1-${id}" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#e62429" stop-opacity="0.22" />
      <stop offset="55%" stop-color="#e62429" stop-opacity="0.06" />
      <stop offset="100%" stop-color="#e62429" stop-opacity="0" />
    </radialGradient>
    <radialGradient id="glow2-${id}" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#f59e0b" stop-opacity="0.16" />
      <stop offset="60%" stop-color="#f59e0b" stop-opacity="0.04" />
      <stop offset="100%" stop-color="#f59e0b" stop-opacity="0" />
    </radialGradient>
    <pattern id="grid-${id}" width="32" height="32" patternUnits="userSpaceOnUse">
      <path d="M 32 0 L 0 0 0 32" fill="none" stroke="#ffffff" stroke-opacity="0.035" stroke-width="1" />
    </pattern>
    <linearGradient id="sheen-${id}" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#ffffff" stop-opacity="0" />
      <stop offset="50%" stop-color="#f4f1ea" stop-opacity="0.22" />
      <stop offset="100%" stop-color="#ffffff" stop-opacity="0" />
    </linearGradient>
  </defs>
  <style>
    @keyframes driftA-${id} {
      0%, 100% { transform: translate(0px, 0px) scale(1); opacity: 0.85; }
      50% { transform: translate(45px, -16px) scale(1.08); opacity: 1; }
    }
    @keyframes driftB-${id} {
      0%, 100% { transform: translate(0px, 0px) scale(1); opacity: 0.75; }
      50% { transform: translate(-42px, 14px) scale(1.1); opacity: 0.95; }
    }
    @keyframes twinkle-${id} {
      0%, 100% { opacity: 0.18; }
      50% { opacity: 0.78; }
    }
    @keyframes sweep-${id} {
      0% { transform: translateX(-${width}px); }
      100% { transform: translateX(${width}px); }
    }
    .blobA-${id} { animation: driftA-${id} 11s ease-in-out infinite; transform-origin: center; }
    .blobB-${id} { animation: driftB-${id} 13s ease-in-out infinite; transform-origin: center; }
    .dot1-${id} { animation: twinkle-${id} 4.2s ease-in-out infinite; }
    .dot2-${id} { animation: twinkle-${id} 5.6s ease-in-out 1.2s infinite; }
    .dot3-${id} { animation: twinkle-${id} 3.8s ease-in-out 2.1s infinite; }
    .sheen-${id} { animation: sweep-${id} 8s ease-in-out infinite; }
  </style>
  <g clip-path="url(#clip-${id})">
    <rect width="${width}" height="${height}" fill="url(#bg-${id})" />
    <rect width="${width}" height="${height}" fill="url(#grid-${id})" />
    <ellipse class="blobA-${id}" cx="${Math.round(width * 0.28)}" cy="${Math.round(height * 0.25)}" rx="260" ry="130" fill="url(#glow1-${id})" />
    <ellipse class="blobB-${id}" cx="${Math.round(width * 0.74)}" cy="${Math.round(height * 0.78)}" rx="250" ry="120" fill="url(#glow2-${id})" />
    <circle class="dot1-${id}" cx="96" cy="48" r="1.6" fill="#f4f1ea" />
    <circle class="dot2-${id}" cx="742" cy="56" r="1.5" fill="#f59e0b" />
    <circle class="dot3-${id}" cx="152" cy="186" r="1.3" fill="#e62429" />
    <circle class="dot1-${id}" cx="684" cy="192" r="1.5" fill="#f4f1ea" />
    <circle class="dot2-${id}" cx="418" cy="30" r="1.2" fill="#f59e0b" />
    <rect class="sheen-${id}" x="0" y="0" width="220" height="1.5" fill="url(#sheen-${id})" />
  </g>
  <rect x="0.75" y="0.75" width="${width - 1.5}" height="${height - 1.5}" rx="${r}" fill="none" stroke="#252936" stroke-width="1.2" />`;
  }

  if (variant === "bento-intro") {
    return `
  <defs>
    <clipPath id="clip-left-${id}">
      <rect x="0" y="0" width="540" height="244" rx="16" />
    </clipPath>
    <clipPath id="clip-rt-${id}">
      <rect x="552" y="0" width="288" height="116" rx="16" />
    </clipPath>
    <clipPath id="clip-rb-${id}">
      <rect x="552" y="128" width="288" height="116" rx="16" />
    </clipPath>
    <linearGradient id="bg-left-${id}" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#140d11" />
      <stop offset="50%" stop-color="#121319" />
      <stop offset="100%" stop-color="#0d0e12" />
    </linearGradient>
    <linearGradient id="bg-side-${id}" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#12141b" />
      <stop offset="100%" stop-color="#0c0e13" />
    </linearGradient>
    <radialGradient id="neb1-${id}" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#e62429" stop-opacity="0.48" />
      <stop offset="48%" stop-color="#991b1b" stop-opacity="0.22" />
      <stop offset="100%" stop-color="#121319" stop-opacity="0" />
    </radialGradient>
    <radialGradient id="neb2-${id}" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#f59e0b" stop-opacity="0.3" />
      <stop offset="55%" stop-color="#b45309" stop-opacity="0.1" />
      <stop offset="100%" stop-color="#121319" stop-opacity="0" />
    </radialGradient>
    <radialGradient id="neb3-${id}" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#be123c" stop-opacity="0.34" />
      <stop offset="60%" stop-color="#881337" stop-opacity="0.1" />
      <stop offset="100%" stop-color="#121319" stop-opacity="0" />
    </radialGradient>
    <radialGradient id="orb-c-${id}" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#e62429" stop-opacity="0.25" />
      <stop offset="65%" stop-color="#e62429" stop-opacity="0.06" />
      <stop offset="100%" stop-color="#e62429" stop-opacity="0" />
    </radialGradient>
    <radialGradient id="orb-a-${id}" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#f59e0b" stop-opacity="0.25" />
      <stop offset="65%" stop-color="#f59e0b" stop-opacity="0.06" />
      <stop offset="100%" stop-color="#f59e0b" stop-opacity="0" />
    </radialGradient>
  </defs>
  <style>
    @keyframes aurora1-${id} {
      0%, 100% { transform: translate(0px, 0px) scale(1); }
      50% { transform: translate(34px, -20px) scale(1.12); }
    }
    @keyframes aurora2-${id} {
      0%, 100% { transform: translate(0px, 0px) scale(1); }
      50% { transform: translate(-28px, 18px) scale(1.1); }
    }
    @keyframes aurora3-${id} {
      0%, 100% { transform: translate(0px, 0px) scale(1); opacity: 0.75; }
      50% { transform: translate(18px, 22px) scale(1.06); opacity: 1; }
    }
    @keyframes pulseC-${id} {
      0%, 100% { opacity: 0.65; }
      50% { opacity: 1; }
    }
    .a1-${id} { animation: aurora1-${id} 9s ease-in-out infinite; transform-origin: 360px 70px; }
    .a2-${id} { animation: aurora2-${id} 12s ease-in-out infinite; transform-origin: 180px 205px; }
    .a3-${id} { animation: aurora3-${id} 10s ease-in-out infinite; transform-origin: 460px 195px; }
    .oc-${id} { animation: pulseC-${id} 6s ease-in-out infinite; }
    .oa-${id} { animation: pulseC-${id} 7.5s ease-in-out 1.5s infinite; }
  </style>
  <g clip-path="url(#clip-left-${id})">
    <rect x="0" y="0" width="540" height="244" fill="url(#bg-left-${id})" />
    <ellipse class="a1-${id}" cx="360" cy="70" rx="235" ry="150" fill="url(#neb1-${id})" />
    <ellipse class="a2-${id}" cx="180" cy="205" rx="215" ry="130" fill="url(#neb2-${id})" />
    <ellipse class="a3-${id}" cx="460" cy="195" rx="185" ry="125" fill="url(#neb3-${id})" />
  </g>
  <rect x="0.75" y="0.75" width="538.5" height="242.5" rx="16" fill="none" stroke="#2d232a" stroke-width="1.2" />
  <g clip-path="url(#clip-rt-${id})">
    <rect x="552" y="0" width="288" height="116" fill="url(#bg-side-${id})" />
    <circle class="oc-${id}" cx="792" cy="34" r="88" fill="url(#orb-c-${id})" />
  </g>
  <rect x="552.75" y="0.75" width="286.5" height="114.5" rx="16" fill="none" stroke="#232735" stroke-width="1.2" />
  <g clip-path="url(#clip-rb-${id})">
    <rect x="552" y="128" width="288" height="116" fill="url(#bg-side-${id})" />
    <circle class="oa-${id}" cx="792" cy="162" r="88" fill="url(#orb-a-${id})" />
  </g>
  <rect x="552.75" y="128.75" width="286.5" height="114.5" rx="16" fill="none" stroke="#232735" stroke-width="1.2" />`;
  }

  if (variant === "about") {
    return `
  <defs>
    <clipPath id="clip-${id}">
      <rect width="${width}" height="${height}" rx="${r}" />
    </clipPath>
    <linearGradient id="bg-${id}" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#140d11" />
      <stop offset="50%" stop-color="#121319" />
      <stop offset="100%" stop-color="#0d0e12" />
    </linearGradient>
    <radialGradient id="neb1-${id}" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#e62429" stop-opacity="0.46" />
      <stop offset="48%" stop-color="#991b1b" stop-opacity="0.22" />
      <stop offset="100%" stop-color="#121319" stop-opacity="0" />
    </radialGradient>
    <radialGradient id="neb2-${id}" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#f59e0b" stop-opacity="0.28" />
      <stop offset="55%" stop-color="#b45309" stop-opacity="0.1" />
      <stop offset="100%" stop-color="#121319" stop-opacity="0" />
    </radialGradient>
    <radialGradient id="neb3-${id}" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#be123c" stop-opacity="0.34" />
      <stop offset="60%" stop-color="#881337" stop-opacity="0.1" />
      <stop offset="100%" stop-color="#121319" stop-opacity="0" />
    </radialGradient>
  </defs>
  <style>
    @keyframes aurora1-${id} {
      0%, 100% { transform: translate(0px, 0px) scale(1); }
      50% { transform: translate(34px, -22px) scale(1.12); }
    }
    @keyframes aurora2-${id} {
      0%, 100% { transform: translate(0px, 0px) scale(1); }
      50% { transform: translate(-28px, 18px) scale(1.1); }
    }
    @keyframes aurora3-${id} {
      0%, 100% { transform: translate(0px, 0px) scale(1); opacity: 0.75; }
      50% { transform: translate(18px, 24px) scale(1.06); opacity: 1; }
    }
    .a1-${id} { animation: aurora1-${id} 9s ease-in-out infinite; transform-origin: center; }
    .a2-${id} { animation: aurora2-${id} 12s ease-in-out infinite; transform-origin: center; }
    .a3-${id} { animation: aurora3-${id} 10s ease-in-out infinite; transform-origin: center; }
  </style>
  <g clip-path="url(#clip-${id})">
    <rect width="${width}" height="${height}" fill="url(#bg-${id})" />
    <ellipse class="a1-${id}" cx="${Math.round(width * 0.68)}" cy="${Math.round(height * 0.28)}" rx="240" ry="155" fill="url(#neb1-${id})" />
    <ellipse class="a2-${id}" cx="${Math.round(width * 0.34)}" cy="${Math.round(height * 0.84)}" rx="220" ry="135" fill="url(#neb2-${id})" />
    <ellipse class="a3-${id}" cx="${Math.round(width * 0.85)}" cy="${Math.round(height * 0.8)}" rx="190" ry="130" fill="url(#neb3-${id})" />
  </g>
  <rect x="0.75" y="0.75" width="${width - 1.5}" height="${height - 1.5}" rx="${r}" fill="none" stroke="#2d232a" stroke-width="1.2" />`;
  }

  if (variant === "side-crimson" || variant === "side-amber") {
    const accent = variant === "side-crimson" ? "#e62429" : "#f59e0b";
    return `
  <defs>
    <clipPath id="clip-${id}">
      <rect width="${width}" height="${height}" rx="${r}" />
    </clipPath>
    <linearGradient id="bg-${id}" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#12141b" />
      <stop offset="100%" stop-color="#0c0e13" />
    </linearGradient>
    <radialGradient id="orb-${id}" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="${accent}" stop-opacity="0.26" />
      <stop offset="65%" stop-color="${accent}" stop-opacity="0.06" />
      <stop offset="100%" stop-color="${accent}" stop-opacity="0" />
    </radialGradient>
  </defs>
  <style>
    @keyframes pulse-${id} {
      0%, 100% { opacity: 0.65; transform: scale(1); }
      50% { opacity: 1; transform: scale(1.1); }
    }
    .orb-${id} { animation: pulse-${id} 6.5s ease-in-out infinite; transform-origin: ${Math.round(width * 0.82)}px ${Math.round(height * 0.28)}px; }
  </style>
  <g clip-path="url(#clip-${id})">
    <rect width="${width}" height="${height}" fill="url(#bg-${id})" />
    <circle class="orb-${id}" cx="${Math.round(width * 0.82)}" cy="${Math.round(height * 0.28)}" r="88" fill="url(#orb-${id})" />
  </g>
  <rect x="0.75" y="0.75" width="${width - 1.5}" height="${height - 1.5}" rx="${r}" fill="none" stroke="#232735" stroke-width="1.2" />`;
  }

  if (variant === "project") {
    return `
  <defs>
    <clipPath id="clip-${id}">
      <rect width="${width}" height="${height}" rx="${r}" />
    </clipPath>
    <linearGradient id="bg-${id}" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#12151d" />
      <stop offset="100%" stop-color="#0d0f15" />
    </linearGradient>
    <linearGradient id="bar-${id}" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#e62429" />
      <stop offset="100%" stop-color="#f59e0b" />
    </linearGradient>
    <linearGradient id="shimmer-${id}" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#ffffff" stop-opacity="0" />
      <stop offset="50%" stop-color="#f59e0b" stop-opacity="0.1" />
      <stop offset="100%" stop-color="#ffffff" stop-opacity="0" />
    </linearGradient>
  </defs>
  <style>
    @keyframes scan-${id} {
      0% { transform: translateX(-${width}px); }
      100% { transform: translateX(${width}px); }
    }
    .scan-${id} { animation: scan-${id} 9s linear infinite; }
  </style>
  <g clip-path="url(#clip-${id})">
    <rect width="${width}" height="${height}" fill="url(#bg-${id})" />
    <rect x="0" y="14" width="3" height="${height - 28}" rx="1.5" fill="url(#bar-${id})" />
    <rect class="scan-${id}" x="0" y="0" width="160" height="${height}" fill="url(#shimmer-${id})" />
  </g>
  <rect x="0.75" y="0.75" width="${width - 1.5}" height="${height - 1.5}" rx="${r}" fill="none" stroke="#222634" stroke-width="1.2" />`;
  }

  if (variant === "stats" || variant === "stack") {
    return `
  <defs>
    <clipPath id="clip-${id}">
      <rect width="${width}" height="${height}" rx="${r}" />
    </clipPath>
    <linearGradient id="bg-${id}" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#11131a" />
      <stop offset="100%" stop-color="#0c0e13" />
    </linearGradient>
    <linearGradient id="sheen-${id}" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#ffffff" stop-opacity="0" />
      <stop offset="50%" stop-color="#f4f1ea" stop-opacity="0.18" />
      <stop offset="100%" stop-color="#ffffff" stop-opacity="0" />
    </linearGradient>
    <radialGradient id="rad-${id}" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#f59e0b" stop-opacity="0.11" />
      <stop offset="100%" stop-color="#f59e0b" stop-opacity="0" />
    </radialGradient>
  </defs>
  <style>
    @keyframes sweep-${id} {
      0% { transform: translateX(-${width}px); }
      100% { transform: translateX(${width}px); }
    }
    @keyframes glow-${id} {
      0%, 100% { opacity: 0.6; }
      50% { opacity: 1; }
    }
    .sheen-${id} { animation: sweep-${id} 10s ease-in-out infinite; }
    .rad-${id} { animation: glow-${id} 7s ease-in-out infinite; }
  </style>
  <g clip-path="url(#clip-${id})">
    <rect width="${width}" height="${height}" fill="url(#bg-${id})" />
    <ellipse class="rad-${id}" cx="${Math.round(width * 0.5)}" cy="${Math.round(height * 0.05)}" rx="${Math.round(width * 0.4)}" ry="70" fill="url(#rad-${id})" />
    <rect class="sheen-${id}" x="0" y="0" width="200" height="1.5" fill="url(#sheen-${id})" />
  </g>
  <rect x="0.75" y="0.75" width="${width - 1.5}" height="${height - 1.5}" rx="${r}" fill="none" stroke="#222634" stroke-width="1.2" />`;
  }

  // Contact pill
  return `
  <defs>
    <clipPath id="clip-${id}">
      <rect width="${width}" height="${height}" rx="${r}" />
    </clipPath>
    <linearGradient id="bg-${id}" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#141720" />
      <stop offset="100%" stop-color="#0e1016" />
    </linearGradient>
  </defs>
  <g clip-path="url(#clip-${id})">
    <rect width="${width}" height="${height}" fill="url(#bg-${id})" />
  </g>
  <rect x="0.75" y="0.75" width="${width - 1.5}" height="${height - 1.5}" rx="${r}" fill="none" stroke="#262b3a" stroke-width="1.2" />`;
}

export function injectAnimation(svgString, { width, height, variant, id }) {
  const backdrop = buildBackdrop(variant, width, height, id);
  const openTagEnd = svgString.indexOf(">");
  if (openTagEnd === -1) return svgString;

  return (
    svgString.slice(0, openTagEnd + 1) +
    backdrop +
    svgString.slice(openTagEnd + 1)
  );
}
