// Live-chat (Tawk.to) configuration and helpers — ported from the original page script.
export const TAWK_PROPERTY_ID =
  process.env.NEXT_PUBLIC_TAWK_PROPERTY_ID || '6b1baec51d07df41bcf37242';
export const TAWK_WIDGET_ID =
  process.env.NEXT_PUBLIC_TAWK_WIDGET_ID || '1k9i25dcj';

export const SUPPORT_EMAIL = 'info@airfare-travel.com';

const validId = (value) => /^[A-Za-z0-9_-]+$/.test(value) && !value.startsWith('YOUR_');
export const tawkConfigured = validId(TAWK_PROPERTY_ID) && validId(TAWK_WIDGET_ID);

export function buildChatEmail(topic, subject = 'Airfare Travel — Travel assistance', fallbackTopic = 'planning my journey') {
  const body =
    'Hello Airfare Travel,\n\nI would like help with: ' +
    (topic || fallbackTopic) +
    '.\n\nPlease contact me about this enquiry.';
  return (
    'mailto:' + SUPPORT_EMAIL +
    '?subject=' + encodeURIComponent(subject) +
    '&body=' + encodeURIComponent(body)
  );
}

export function presenceCopy(status) {
  const online = status === 'online';
  const away = status === 'away';
  return {
    online,
    label: online
      ? 'Our team is available now'
      : away
        ? 'You can leave a message'
        : 'Message us anytime',
    title: online
      ? 'A specialist is available in chat'
      : away
        ? 'Our team is currently away'
        : 'Our team is currently offline',
    copy: online
      ? 'Chat is available now. Start with one question and take the conversation at your pace.'
      : 'If offline messaging is enabled in Tawk.to, you can leave a message in the chat widget. You can also email info@airfare-travel.com and include a convenient way for us to reply.',
  };
}
