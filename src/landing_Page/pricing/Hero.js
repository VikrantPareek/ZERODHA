import React from "react";

function Hero() {
  return (
    <div className="container mt-5 pt-5 mb-5">
      <h1 className="mt-5 pt-4 text-center">Charges</h1>
      <h4 className="text-center text-muted fw-normal mb-5 pb-5">
        List of all charges and taxes
      </h4>
      <div className="row">
        <div className="col-3 offset-1 text-center">
          <img
            src="media/images/pricing0.svg"
            className="mb-3"
            alt="img"
            style={{ height: "25vh" }}
          />
          <h2>Free equity delivery</h2>
          <p
            style={{ fontSize: "1.02rem", lineHeight: "1.8" }}
            className="mt-4"
          >
            All equity delivery investments (NSE, BSE), are absolutely free — ₹
            0 brokerage.
          </p>
        </div>
        <div className="col-4 ps-3 text-center">
          <img
            src="media/images/intradayTrades.svg"
            className="mb-3"
            alt="img"
            style={{ height: "25vh" }}
          />
          <h2>Intraday and F&O trades</h2>
          <p
            style={{ fontSize: "1.02rem", lineHeight: "1.8" }}
            className="mt-4"
          >
            Flat ₹ 20 or 0.03% (whichever is lower) per executed order on
            intraday trades across equity, currency, and commodity trades. Flat
            ₹20 on all option trades.
          </p>
        </div>
        <div className="col-3 ps-3 text-center">
          <img
            src="media/images/pricing0.svg"
            className="mb-3"
            alt="img"
            style={{ height: "25vh" }}
          />
          <h2>Free direct MF</h2>
          <p
            style={{ fontSize: "1.02rem", lineHeight: "1.8" }}
            className="mt-4"
          >
            All direct mutual fund investments are absolutely free — ₹ 0
            commissions & DP charges.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Hero;
