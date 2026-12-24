export default function IsometricBackground() {
  return (
    <div className="iso-bg" aria-hidden="true">
      <svg className="iso-svg" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern
            id="iso-cubes"
            width="104"
            height="180"
            patternUnits="userSpaceOnUse"
            patternTransform="scale(1.05)"
          >
            {/* Upper isometric cube wireframe */}
            <path
              d="M52 0 L104 30 L104 90 L52 120 L0 90 L0 30 Z M52 0 L52 60 M0 30 L52 60 L104 30 M52 60 L52 120"
              fill="none"
              stroke="rgba(220, 38, 38, 0.34)"
              strokeWidth="0.9"
              strokeLinejoin="round"
            />
            {/* Lower interlocking cube facets */}
            <path
              d="M0 90 L0 150 L52 180 L104 150 L104 90 M52 120 L52 180 M0 150 L52 120 L104 150"
              fill="none"
              stroke="rgba(255, 48, 48, 0.22)"
              strokeWidth="0.8"
              strokeLinejoin="round"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#iso-cubes)" />
      </svg>
      <div className="iso-vignette" />
      <div className="iso-red-glow" />
      <div className="iso-text-scrim" />
    </div>
  );
}
