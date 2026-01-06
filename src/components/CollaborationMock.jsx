import React from 'react';
import { useSelector } from 'react-redux';

function CollaborationMock() {
  const items = useSelector((state) => state.tasks.items);

  const handleShare = () => {
    const payload = {
      sharedAt: new Date().toISOString(),
      tasksCount: items.length
    };
    alert(
      `Mock share link generated:\n\n${window.location.origin}/share?data=${encodeURIComponent(
        JSON.stringify(payload)
      )}\n\n(No real backend implemented.)`
    );
  };

  return (
    <div className="collaboration-mock">
      <button type="button" className="secondary-btn" onClick={handleShare}>
        Share (Mock)
      </button>
    </div>
  );
}

export default CollaborationMock;
