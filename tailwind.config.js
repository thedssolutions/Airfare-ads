/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
  ],
  // Preflight is OFF so the original design (its own resets + browser defaults)
  // renders pixel-for-pixel the same. Tailwind utilities are still fully available.
  corePlugins: {
    preflight: false,
  },
  theme: {
    extend: {
      colors: {
        bg: 'var(--bg)',
        panel: 'var(--panel)',
        panel2: 'var(--panel2)',
        ink: 'var(--ink)',
        muted: 'var(--muted)',
        gold: 'var(--gold)',
        gold2: 'var(--gold2)',
        line: 'var(--line)',
        'brand-navy': '#10263B',
        'brand-cream': '#FBF7EF',
      },
      fontFamily: {
        sans: ["'DM Sans'", 'sans-serif'],
        serif: ["'Playfair Display'", 'serif'],
      },
    },
  },
  plugins: [],
};
