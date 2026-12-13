'use client';

import { useChat } from '../ChatProvider';

export default function MilesMobileBar() {
  const { openChat } = useChat();
  return (
    <div className="mobilebar">
      <button className="btn" onClick={() => openChat('I would like help using my miles or points.')}>
        <svg fill="none" height="20" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" width="20">
          <path d="M20 11.5a7.5 7.5 0 0 1-7.5 7.5H6l-3 2v-6.5A7.5 7.5 0 1 1 20 11.5Z"></path>
        </svg>{' '}
        Chat about my rewards
      </button>
    </div>
  );
}
