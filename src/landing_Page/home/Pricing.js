import React from "react";

function Pricing() {
  return (
    <div className="container pt-5">
      <div className="row">
        <div className="col-4 offset-1 mt-5">
          <h2>Unbeatable pricing</h2>
          <p className="mt-4" style={{ lineHeight: "1.75" }}>
            We pioneered the concept of discount broking and price transparency
            in India. Flat fees and no hidden charges.
          </p>
          <a href="" className="text-decoration-none">
            See pricing <i class="fa-solid fa-arrow-right"></i>
          </a>
        </div>
        <div className="col-7 mt-5 ps-5">
          <div className="row">
            <div className="col-4">
              <img
                src="media/images/pricingMF.svg"
                alt="img"
                style={{ width: "50%" }}
              />
              <p> Free account opening</p>
            </div>
            <div className="col-4">
              <img
                src="media/images/pricingMF.svg"
                alt="img"
                style={{ width: "50%" }}
              />
              <p> Free equity delivery and direct mutual funds</p>
            </div>
            <div className="col-4">
              <img
                src="media/images/intradayTrades.svg"
                alt="img"
                style={{ width: "50%" }}
              />
              <p> Intraday and F&O</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Pricing;
