import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <div className="row mb-5">
      <nav class="navbar navbar-expand-lg bg-white fixed-top border-bottom p-3">
        <div class="container-fluid offset-1">
          <Link class="navbar-brand" to="/" className="ms-5">
            <img
              src="media/images/logo.svg"
              className="ms-2"
              alt="logo"
              style={{ width: "22%" }}
            />
          </Link>
          <button
            class="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNavAltMarkup"
            aria-controls="navbarNavAltMarkup"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span class="navbar-toggler-icon"></span>
          </button>
          <div class="collapse navbar-collapse" id="navbarNavAltMarkup">
            <div class="navbar-nav">
              <Link class="nav-link" aria-current="page" to="/signup">
                Signup
              </Link>
              <Link class="nav-link ms-4" to="/about">
                About
              </Link>
              <Link class="nav-link ms-4" to="/product">
                Products
              </Link>
              <Link class="nav-link ms-4" to="/pricing">
                Pricing
              </Link>
              <Link class="nav-link ms-4" to="/support">
                Support
              </Link>
            </div>
          </div>
        </div>
      </nav>
    </div>
  );
}

export default Navbar;
