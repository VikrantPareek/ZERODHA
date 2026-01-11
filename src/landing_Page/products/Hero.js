import React from "react";

function Hero() {
  return (
    <div className="container pt-5">
      <div className="row mt-5 pt-3 text-center pb-5">
        <div className="border-bottom offset-1 pb-5 col-10">
          <h1>Zerodha Products</h1>
          <h5 className="fw-normal mt-2">
            Sleek, modern, and intuitive trading platforms
          </h5>
          <p className="mt-3 pb-5">
            Check out our{" "}
            <a href="" className="text-decoration-none">
              investment offerings
            </a>{" "}
            <i class="fa-solid fa-arrow-right"></i>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Hero;
