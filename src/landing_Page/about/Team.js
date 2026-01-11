import React from "react";

function Team() {
  return (
    <div className="container pt-5 mb-3 pb-5">
      <div className="row">
        <h2 className="text-center">People</h2>
        <div className="col-3 offset-2 mt-3 pt-5">
          <img
            src="media/images/nithinKamath.jpg"
            style={{ borderRadius: "100%", width: "95%" }}
            alt="img"
          />
          <h5 className="fw-normal pt-3 offset-2 ps-4">Nithin Kamath</h5>
          <p className="offset-3 ps-2">Founder, CEO</p>
        </div>
        <div className="col-5 ms-5 mt-5 pt-5" style={{ fontSize: "1.05rem" }}>
          <p>
            Nithin bootstrapped and founded Zerodha in 2010 to overcome the
            hurdles he faced during his decade long stint as a trader. Today,
            Zerodha has changed the landscape of the Indian broking industry.
          </p>
          <p>
            He is a member of the SEBI Secondary Market Advisory Committee
            (SMAC) and the Market Data Advisory Committee (MDAC).
          </p>
          <p>Playing basketball is his zen.</p>
          <p>
            Connect on &nbsp;
            <a href="" className="text-decoration-none">
              Homepage
            </a>&nbsp;
            /&nbsp;
            <a href="" className="text-decoration-none">
              TradingQnA
            </a>
           &nbsp; /&nbsp;
            <a href="" className="text-decoration-none">
              Twitter
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Team;
