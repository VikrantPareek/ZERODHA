import React from "react";

function Hero() {
  return (
    <div className="container-fluid bg-primary text-white mt-5 pt-5 ps-5">
      <div className="conatiner ps-5">
        <div className="row mt-4">
          <div className="col-4 offset-1">
            <h5>Support Portal</h5>
          </div>
          <div className="col-2 offset-4">
            <a href="" className="text-white" style={{ fontSize: "1.1rem" }}>
              Track tickets
            </a>
          </div>
        </div>
        <div className="row">
          <div className="col-6 offset-1 mt-4 pt-4 mb-5 pb-3">
            <h4 className="fw-normal mb-3">
              Search for an answer or browse help topics to create a <br />{" "}
              ticket
            </h4>
            <input
              type="text"
              placeholder="Eg: how do i activate F&O, why is my order getting rejected ..."
              style={{
                height: "4rem",
                border: "none",
                borderTopLeftRadius: "0.15rem",
                borderEndStartRadius: "0.15rem",
                fontSize: "1.1rem",
              }}
              className="col-10 ps-4 mt-4 mb-3"
            />
            <button
              className="bg-white fs-5"
              style={{
                height: "4rem",
                border: "none",
                borderBottom: "2px solid white",
                width: "3.5rem",
              }}
            >
              <i class="fa-solid text-muted fa-magnifying-glass"></i>
            </button>
            <p style={{ fontSize: "1.1rem" }}>
              <a href="" className="text-white">
                Track account opening
              </a>
              <a href="" className="text-white ms-3">
                {" "}
                Track segment activation{" "}
              </a>
              <a href="" className="text-white ms-3">
                {" "}
                Intraday margins
              </a>{" "}
              <br />
              <a href="" className="text-white mt-3 mb-4 d-block">
                {" "}
                Kite user manual
              </a>
            </p>
          </div>
          <div className="col-4 mt-5 pt-4">
            <h5 className="mt-3 mb-3">Featured</h5>
            <ol style={{ fontSize: "1.1rem" }}>
              <li>
                <a href="" className="text-white mb-3 d-block">
                  Quarterly Settlement of Funds - July 2025
                </a>
              </li>
              <li>
                <a href="" className="text-white">
                  Exclusion of F&O contracts on 8 securities from August 29,
                  2025
                </a>
              </li>
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Hero;
