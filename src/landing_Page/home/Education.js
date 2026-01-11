import React from "react";

function Education() {
  return (
    <div className="container pt-5 mt-5">
      <div className="row pt-5 text-muted">
        <div className="col-4 offset-1">
          <img src="media/images/education.svg" alt="img" style={{height:"90%"}} />
        </div>
        <div className="col-5 ps-5 mt-3 offset-1">
          <h2>Free and open market education</h2>
          <p className="mt-4">
            Varsity, the largest online stock market education book in the world
            covering everything from the basics to advanced trading.
          </p>
          <a href="" className="text-decoration-none">Varsity <i class="fa-solid fa-arrow-right"></i></a>
          <p className="mt-4">
            TradingQ&A, the most active trading and investment community in India for all your market related queries.
          </p>
          <a href="" className="text-decoration-none">TradingQ&A  <i class="fa-solid fa-arrow-right"></i></a>
        </div>
      </div>
    </div>
  );
}

export default Education;
