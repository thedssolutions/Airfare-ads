export default function Logo() {
  return (
    <>
      <span className="brandmark" aria-hidden="true">
        <svg viewBox="0 0 48 48" width="28" height="28" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M5 30.5 41.5 10 26 27.5 14 35l5.5-10L5 30.5Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
          <path d="m19.5 25.5 8.5 12 2-15" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M5 13.5 18 19" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      </span>
      <span>
        <strong>Airfare Travel</strong>
        <small className="brand-subtitle">Independent&nbsp;Travel&nbsp;Agency</small>
      </span>
    </>
  );
}
