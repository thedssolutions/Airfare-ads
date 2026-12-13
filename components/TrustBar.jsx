const ITEMS = [
  { icon: '◎', title: 'Multi-airline comparison', text: 'Explore options from trusted airlines.' },
  { icon: '◇', title: 'Clear fees before booking', text: 'Understand agency and airline charges.' },
  { icon: '♙', title: 'Personal assistance', text: 'Real people helping you plan.' },
  { icon: '♡', title: 'Senior-friendly support', text: 'Patient, family-inclusive service.' },
];

export default function TrustBar() {
  return (
    <div className="wrap trust">
      {ITEMS.map((i) => (
        <div className="trust-item" key={i.title}>
          <div className="icon">{i.icon}</div>
          <b>{i.title}</b>
          <span>{i.text}</span>
        </div>
      ))}
    </div>
  );
}
