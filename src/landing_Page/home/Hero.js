import React from "react";

function Hero() {
  return (
    <div className="container p-5">
      <div className="row text-center">
        <img src="media/images/homehero.png" alt="hero_img" className="col-8 offset-2 mb-5 mt-5" />
        <h1>Invest in everything</h1>
        <p className="fs-5 mt-2 mb-5 text-dark-emphasis">
          Online platform to invest in stocks, derivatives, mutual funds, ETFs,
          bonds, and more.
        </p>
        <button className="btn btn-primary offset-5 col-2 fs-5">Sign up for free</button>
      </div>
    </div>
  );
}

export default Hero;
