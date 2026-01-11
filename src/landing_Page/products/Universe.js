import React from "react";

function Universe() {
  return (
    <div className="container">
      <div className="row mt-5 mb-4 pt-5">
        <h5 className="fw-normal text-center">
          Want to know more about our technology stack? Check out the{" "}
          <a href="" className="text-decoration-none">
            Zerodha.tech
          </a>{" "}
          blog.
        </h5>
        <h2 className="text-center pt-5 mt-5">The Zerodha Universe</h2>
        <p className="text-center mt-3">
          Extend your trading and investment experience even further with our
          partner platforms
        </p>
        <div className="col-3 offset-1 ps-5 text-center mt-5">
          <img
            src="media/images/zerodhaFundhouse.png"
            style={{height:"7vh"}}
            alt="img"
          />
          <p style={{ fontSize: "0.8rem" }} className="text-muted mt-3 mb-5 pb-3">
            Our asset management venture that is creating simple and transparent
            index funds to help you save for your goals.
          </p>
          <img src="media/images/streakLogo.png" style={{height:"7vh"}} alt="img" />
          <p style={{ fontSize: "0.8rem" }} className="text-muted mt-3">
            Systematic trading platform that allows you to create and backtest
            strategies without coding.
          </p>
        </div>
        <div className="col-3 ps-5 ms-5 text-center mt-5">
          <img
            src="media/images/sensibullLogo.svg"
            style={{height:"5vh"}}
            alt="img"
          />
          <p style={{ fontSize: "0.8rem" }} className="text-muted mt-3 mb-5 pb-3">
            Our asset management venture that is creating simple and transparent
            index funds to help you save for your goals.
          </p>
          <img
            src="media/images/smallcaseLogo.png"
            style={{height:"7vh"}}
            alt="img"
          />
          <p style={{ fontSize: "0.8rem" }} className="text-muted mt-3">
            Our asset management venture that is creating simple and transparent
            index funds to help you save for your goals.
          </p>
        </div>
        <div className="col-3 ps-5 ms-5 text-center mt-5">
          <img src="media/images/tijori.svg" style={{height:"7vh"}} alt="img" />
          <p style={{ fontSize: "0.8rem" }} className="text-muted mb-5 pb-3 mt-3">
            Our asset management venture that is creating simple and transparent
            index funds to help you save for your goals.
          </p>
          <img src="media/images/dittoLogo.png" style={{height:"7vh"}} alt="img" />
          <p style={{ fontSize: "0.8rem" }} className="text-muted mt-3">
            Our asset management venture that is creating simple and transparent
            index funds to help you save for your goals.
          </p>
        </div>
        <button className="btn btn-primary col-2 offset-5 mt-4 mb-5">Sign up for free</button>
      </div>
    </div>
  );
}

export default Universe;
