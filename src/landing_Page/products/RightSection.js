import React from "react";

function RightSection({h2, p, a, img}) {
  return (
    <div className="container pt-5 mt-5 pb-5 mb-5">
        <div className="row mt-5 pt-5 mb-5 pb-5">
            <div className="col-4 ps-5 offset-1 mt-5 pt-5">
                <h2>{h2}</h2>
                <p style={{ fontSize: "1.1rem", lineHeight: "1.75" }}
            className="mt-4">{p}</p>
                <a href="" className="text-decoration-none">{a} <i class="fa-solid fa-arrow-right"></i></a>
            </div>
            <div className="col-5 ps-5 ms-5 me-5">
                <img src={img} alt="img"/>
            </div>
        </div>
    </div>
  );
}

export default RightSection;
