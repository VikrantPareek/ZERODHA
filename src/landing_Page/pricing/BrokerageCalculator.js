import React from "react";
import { useState } from "react";

function BrokerageCalculator() {
  let [activation, setActivation] = useState("equity");
  return (
    <div className="container">
      <div className="row col-10 offset-1 border-bottom mb-2">
        <div className="col-1">
          <h3
            id="equity"
            style={{ cursor: "pointer" }}
            className={activation === "equity" ? "text-primary" : ""}
            onClick={() => {
              setActivation("equity");
            }}
          >
            Equity
          </h3>
          <div
            style={{
              width: "5rem",
              height: "1.5px",
              backgroundColor: "blue",
              display: activation === "equity" ? "block" : "none",
            }}
          ></div>
        </div>
        <div className="col-1 ps-5 me-4">
          <h3
            id="currency"
            style={{ cursor: "pointer" }}
            className={activation === "currency" ? "text-primary" : ""}
            onClick={() => {
              setActivation("currency");
            }}
          >
            Currency
          </h3>
          <div
            style={{
              width: "7.5rem",
              height: "1.5px",
              backgroundColor: "blue",
              display: activation === "currency" ? "block" : "none",
            }}
          ></div>
        </div>
        <div className="col-1 ps-5 ms-5">
          <h3
            id="commodity"
            style={{ cursor: "pointer" }}
            className={activation === "commodity" ? "text-primary" : ""}
            onClick={() => {
              setActivation("commodity");
            }}
          >
            Commodity
          </h3>
          <div
            style={{
              width: "9.5rem",
              height: "1.5px",
              backgroundColor: "blue",
              display: activation === "commodity" ? "block" : "none",
            }}
          ></div>
        </div>
      </div>
      <div className="row">
        <div className="col-10 offset-1 equity">
          <table
            className="border col-12 mt-4"
            style={{
              borderCollapse: "separate",
              overflow: "hidden",
              borderRadius: "0.25rem",
              display: activation === "equity" ? !"none" : "none",
            }}
          >
            <thead className="border-bottom">
              <tr>
                <th className="fw-semibold p-3 border-bottom"></th>
                <th className="fw-semibold p-3 border-bottom">
                  Equity delivery
                </th>
                <th className="fw-semibold p-3 border-bottom">
                  Equity intraday{" "}
                </th>
                <th className="fw-semibold p-3 border-bottom">
                  F&O - Futures{" "}
                </th>
                <th className="fw-semibold p-3 border-bottom">F&O - Options</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="p-3">Brokerage</td>
                <td className="p-3">Zero Brokerage</td>
                <td className="p-3">
                  0.03% or Rs. 20/executed order whichever is lower{" "}
                </td>
                <td className="p-3">
                  0.03% or Rs. 20/executed order whichever is lower{" "}
                </td>
                <td className="p-3">Flat Rs. 20 per executed order</td>
              </tr>
              <tr style={{ backgroundColor: "#fbfbfb" }}>
                <td className="p-3">STT/CTT </td>
                <td className="p-3">0.1% on buy & sell</td>
                <td className="p-3">0.025% on the sell side </td>
                <td className="p-3">0.02% on the sell side </td>
                <td className="p-3">
                  <ul>
                    <li>
                      0.125% of the intrinsic value on options that are bought
                      and exercised
                    </li>
                    <li>0.1% on sell side (on premium)</li>
                  </ul>
                </td>
              </tr>
              <tr>
                <td className="p-3">Transaction charges </td>
                <td className="p-3">
                  NSE: 0.00297%
                  <br />
                  BSE: 0.00375%
                </td>
                <td className="p-3">
                  NSE: 0.00297%
                  <br />
                  BSE: 0.00375%
                </td>
                <td className="p-3">
                  NSE: 0.00173%
                  <br />
                  BSE: 0
                </td>
                <td className="p-3">
                  NSE: 0.03503% (on premium)
                  <br />
                  BSE: 0.0325% (on premium)
                </td>
              </tr>
              <tr style={{ backgroundColor: "#fbfbfb" }}>
                <td className="p-3">GST</td>
                <td className="p-3">
                  18% on (brokerage + SEBI charges + transaction charges)
                </td>
                <td className="p-3">
                  18% on (brokerage + SEBI charges + transaction charges){" "}
                </td>
                <td className="p-3">
                  18% on (brokerage + SEBI charges + transaction charges)
                </td>
                <td className="p-3">
                  18% on (brokerage + SEBI charges + transaction charges)
                </td>
              </tr>
              <tr>
                <td className="p-3">SEBI charges </td>
                <td className="p-3">₹10 / crore</td>
                <td className="p-3">₹10 / crore</td>
                <td className="p-3">₹10 / crore</td>
                <td className="p-3">₹10 / crore</td>
              </tr>
              <tr style={{ backgroundColor: "#fbfbfb" }}>
                <td className="p-3">Stamp charges </td>
                <td className="p-3">0.015% or ₹1500 / crore on buy side</td>
                <td className="p-3">0.003% or ₹300 / crore on buy side</td>
                <td className="p-3">0.002% or ₹200 / crore on buy side</td>
                <td className="p-3">0.003% or ₹300 / crore on buy side</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="col-10 offset-1 currency">
          <table
            className="border col-12 mt-4"
            style={{
              borderCollapse: "separate",
              overflow: "hidden",
              borderRadius: "0.25rem",
              display: activation === "currency" ? !"none" : "none",
            }}
          >
            <thead className="border-bottom">
              <tr>
                <th className="fw-semibold p-3 border-bottom"></th>
                <th className="fw-semibold p-3 border-bottom">
                  Currency futures{" "}
                </th>
                <th className="fw-semibold p-3 border-bottom">
                  Currency options
                </th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="p-3">Brokerage</td>
                <td className="p-3">
                  0.03% or ₹ 20/executed order whichever is lower{" "}
                </td>
                <td className="p-3">₹ 20/executed order</td>
              </tr>
              <tr style={{ backgroundColor: "#fbfbfb" }}>
                <td className="p-3">STT/CTT </td>
                <td className="p-3">No STT </td>
                <td className="p-3">No STT</td>
              </tr>
              <tr>
                <td className="p-3">Transaction charges </td>
                <td className="p-3">
                  NSE: 0.00035%
                  <br />
                  BSE: 0.00045%
                </td>
                <td className="p-3">
                  NSE: 0.0311%
                  <br />
                  BSE: 0.001%
                </td>
              </tr>
              <tr style={{ backgroundColor: "#fbfbfb" }}>
                <td className="p-3">GST</td>
                <td className="p-3">
                  18% on (brokerage + SEBI charges + transaction charges)
                </td>
                <td className="p-3">
                  18% on (brokerage + SEBI charges + transaction charges)
                </td>
              </tr>
              <tr>
                <td className="p-3">SEBI charges </td>
                <td className="p-3">₹10 / crore</td>
                <td className="p-3">₹10 / crore</td>
              </tr>
              <tr style={{ backgroundColor: "#fbfbfb" }}>
                <td className="p-3">Stamp charges </td>
                <td className="p-3"> 0.0001% or ₹10 / crore on buy side</td>
                <td className="p-3"> 0.0001% or ₹10 / crore on buy side</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="col-10 offset-1 commodity">
          <table
            className="border col-12 mt-4"
            style={{
              borderCollapse: "separate",
              overflow: "hidden",
              borderRadius: "0.25rem",
              display: activation === "commodity" ? !"none" : "none",
            }}
          >
            <thead className="border-bottom">
              <tr>
                <th className="fw-semibold p-3 border-bottom"></th>
                <th className="fw-semibold p-3 border-bottom">
                  Commodity futures{" "}
                </th>
                <th className="fw-semibold p-3 border-bottom">
                  Commodity options
                </th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="p-3">Brokerage</td>
                <td className="p-3">
                  0.03% or Rs. 20/executed order whichever is lower{" "}
                </td>
                <td className="p-3">₹ 20/executed order</td>
              </tr>
              <tr style={{ backgroundColor: "#fbfbfb" }}>
                <td className="p-3">STT/CTT </td>
                <td className="p-3">0.01% on sell side (Non-Agri) </td>
                <td className="p-3">0.05% on sell side</td>
              </tr>
              <tr>
                <td className="p-3">Transaction charges </td>
                <td className="p-3">
                  MCX: 0.0021%
                  <br />
                  NSE: 0.0001%
                </td>
                <td className="p-3">
                  MCX: 0.0418%
                  <br />
                  NSE: 0.001%
                </td>
              </tr>
              <tr style={{ backgroundColor: "#fbfbfb" }}>
                <td className="p-3">GST</td>
                <td className="p-3">
                  18% on (brokerage + SEBI charges + transaction charges)
                </td>
                <td className="p-3">
                  18% on (brokerage + SEBI charges + transaction charges)
                </td>
              </tr>
              <tr>
                <td className="p-3">SEBI charges </td>
                <td className="p-3">
                  Agri:
                  <br />
                  ₹1 / crore
                  <br />
                  Non-agri:
                  <br />
                  ₹10 / crore
                </td>
                <td className="p-3">₹10 / crore</td>
              </tr>
              <tr style={{ backgroundColor: "#fbfbfb" }}>
                <td className="p-3">Stamp charges </td>
                <td className="p-3">0.002% or ₹200 / crore on buy side </td>
                <td className="p-3">0.003% or ₹300 / crore on buy side</td>
              </tr>
            </tbody>
          </table>
        </div>
        <h5 className="col-10 text-center offset-1 fw-normal pt-3 mt-3">
          <a href className="text-decoration-none">
            Calculate your costs upfront
          </a>
          using our brokerage calculator
        </h5>
      </div>
    </div>
  );
}

export default BrokerageCalculator;
