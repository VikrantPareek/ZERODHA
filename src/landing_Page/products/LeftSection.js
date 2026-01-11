import React from "react";

function LeftSection({ img, h2, p, a1, a2 }) {
  return (
    <div className="container mt-4">
      <div className="row">
        <div className="col-5 ps-5 offset-1 me-5">
          <img src={img} alt="img" />
        </div>
        <div className="col-4 pt-4 ps-5 offset-1 mt-4">
          <h2>{h2}</h2>
          <p
            style={{ fontSize: "1.1rem", lineHeight: "1.75" }}
            className="mt-4"
          >
            {p}
          </p>
          {a1 && a1.length ? (
            <a href="" className="text-decoration-none">
              {a1} <i class="fa-solid fa-arrow-right"></i>
            </a>
          ) : null}
          {a2 && a2.length ? (
            <a href="" className="ps-5 ms-3 text-decoration-none">
              {a2} <i class="fa-solid fa-arrow-right"></i>
            </a>
          ) : null}
          <br />
          <img
            className="pt-4"
            src="media/images/googlePlayBadge.svg"
            alt="img"
          />
          <img
            className="pt-4 ms-4"
            src="media/images/appstoreBadge.svg"
            alt="img"
          />
        </div>
      </div>
    </div>
  );
}

export default LeftSection;
