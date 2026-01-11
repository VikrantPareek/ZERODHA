import React from "react";

function Trust() {
  return (
    <div className="container">
      <div className="row mt-5 mb-5">
        <div className="col-4 offset-1 mt-3 text-muted">
          <h2>Trust with confidence</h2>
          <h5 className="mt-5">Customer-first always</h5>
          <p style={{ lineHeight: "1.75" }}>
            That's why 1.6+ crore customers trust Zerodha with ~ ₹6 lakh crores
            of equity investments and contribute to 15% of daily retail exchange
            volumes in India.
          </p>
          <h5 className="pt-3">No spam or gimmicks</h5>
          <p style={{ lineHeight: "1.75" }}>
            No gimmicks, spam, "gamification", or annoying push notifications.
            High quality apps that you use at your pace, the way you like. Our
            philosophies.
          </p>
          <h5 className="pt-3">The Zerodha universe</h5>
          <p style={{ lineHeight: "1.75" }}>
            Not just an app, but a whole ecosystem. Our investments in 30+
            fintech startups offer you tailored services specific to your needs.
          </p>
          <h5 className="pt-3">Do better with money</h5>
          <p style={{ lineHeight: "1.75" }}>
            With initiatives like Nudge and Kill Switch, we don't just
            facilitate transactions, but actively help you do better with your
            money.
          </p>
        </div>
        <div className="col-4 ps-5">
          <img
            src="media/images/ecosystem.png"
            alt="img"
            style={{height:"90vh"}}
          />
            <a href="" className="text-decoration-none ms-5 ps-4">
              Explore our products <i class="fa-solid fa-arrow-right"></i>
            </a>
            <a href="" className="text-decoration-none ms-4">
              Try Kite demo <i class="fa-solid fa-arrow-right"></i>
            </a>
        </div>
      </div>
      <div className="row col-8 offset-2">
        <img src="media/images/pressLogos.png" className="mt-3" alt="img" style={{}} />
      </div>
    </div>
  );
}

export default Trust;
