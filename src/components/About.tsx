import React from 'react';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-4 content-container">
      <h2 className="mb-4">About</h2>
      <div className="space-y-3 text-base leading-relaxed">
        <p>
          Working on AI in genomics. Always looking for more compute, please email if you have GPUs.
        </p>
      </div>
    </section>
  );
};
