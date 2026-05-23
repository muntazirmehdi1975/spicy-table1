import React from 'react';
export default function About() {
  return (
    <section className="section container narrow">
      <span className="eyebrow">About Us</span>
      <h2>Built around comfort food, quick service, and honest flavor.</h2>
      <p>
        Spice Table brings together two everyday cravings: proper Desi meals and dependable fast food. Our kitchen prepares biryani, karahi, BBQ, burgers, pizza, fries, drinks, and desserts with fresh ingredients and consistent portions.
      </p>
      <div className="about-grid">
        <div><strong>Fresh Prep</strong><p>Food is prepared in small batches throughout the day.</p></div>
        <div><strong>Reliable Delivery</strong><p>Orders are packed carefully with clear status updates.</p></div>
        <div><strong>Balanced Menu</strong><p>Family meals, solo lunches, snacks, and sweet finishes in one place.</p></div>
      </div>
    </section>
  );
}
