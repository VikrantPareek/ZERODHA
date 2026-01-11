import React from 'react';

function CreateTicket() {
    return (  
        <div className='container mt-5 mb-5 pb-4'>
            <div className='row'>
                <h5 className='col-10 offset-1 mb-3 fw-normal text-muted'>To create a ticket, select a relevant topic</h5>
                <div className='col-3 mt-4 offset-1'>
                    <h5 className='fw-normal mb-4'><i class="fa-solid fa-circle-plus"></i> Account Opening</h5>
                    <a href='' style={{fontSize:"0.9rem"}} className='text-decoration-none ms-2 ps-3'>Resident individual</a><br/>
                   <a href='' style={{fontSize:"0.9rem"}} className='text-decoration-none ms-2 ps-3 d-block mb-2 mt-2'> Minor</a>
                   <a href='' style={{fontSize:"0.9rem"}} className='text-decoration-none ms-2 ps-3'> Non Resident Indian (NRI)</a><br/>
                    <a href='' style={{fontSize:"0.9rem"}} className='text-decoration-none ms-2 ps-3 d-block mb-2 mt-2'>Company, Partnership, HUF and LLP</a>
                   <a href='' style={{fontSize:"0.9rem"}} className='text-decoration-none ms-2 ps-3'> Glossary</a>
                </div>
                <div className='col-3 mt-4 ms-5'>
                    <h5 className='fw-normal mb-4'><i class="fa-solid fa-user"></i> Your Zerodha Account</h5>
                    <a href='' style={{fontSize:"0.9rem"}} className='text-decoration-none ms-2 ps-3'>Your Profile</a><br/>
                   <a href='' style={{fontSize:"0.9rem"}} className='text-decoration-none ms-2 ps-3 d-block mb-2 mt-2'> Account modification</a>
                   <a href='' style={{fontSize:"0.9rem"}} className='text-decoration-none ms-2 ps-3 d-block'> Client Master Report (CMR) and Depository Participant (DP)</a>
                    <a href='' style={{fontSize:"0.9rem"}} className='text-decoration-none ms-2 ps-3 d-block mb-2 mt-2'>Nomination</a>
                   <a href='' style={{fontSize:"0.9rem"}} className='text-decoration-none ms-2 ps-3'> Transfer and conversion of securities</a>
                </div>
                <div className='col-4 mt-4 ms-5'>
                    <h5 className='fw-normal mb-4'><i class="fa-solid fa-chart-simple"></i> Kite</h5>
                    <a href='' style={{fontSize:"0.9rem"}} className='text-decoration-none ms-2 ps-3'>IPO</a><br/>
                   <a href='' style={{fontSize:"0.9rem"}} className='text-decoration-none ms-2 ps-3 d-block mb-2 mt-2'>Trading FAQs</a>
                   <a href='' style={{fontSize:"0.9rem"}} className='text-decoration-none ms-2 ps-3 d-block'>
Margin Trading Facility (MTF) and Margins</a>
                    <a href='' style={{fontSize:"0.9rem"}} className='text-decoration-none ms-2 ps-3 d-block mb-2 mt-2'>Charts and orders</a>
                   <a href='' style={{fontSize:"0.9rem"}} className='text-decoration-none ms-2 d-block mb-2 ps-3'> Alerts and Nudges</a>
                   <a href='' style={{fontSize:"0.9rem"}} className='text-decoration-none ms-2 ps-3'>General</a>
                </div>
            </div>
             <div className='row mt-3 pt-3 pb-5'>
                 <div className='col-3 mt-4 offset-1'>
                    <h5 className='fw-normal mb-4'><i class="fa-solid fa-wallet"></i> Funds</h5>
                    <a href='' style={{fontSize:"0.9rem"}} className='text-decoration-none ms-2 ps-3'>Add money</a><br/>
                   <a href='' style={{fontSize:"0.9rem"}} className='text-decoration-none ms-2 ps-3 d-block mb-2 mt-2'> Withdraw money</a>
                   <a href='' style={{fontSize:"0.9rem"}} className='text-decoration-none ms-2 ps-3'> Add bank accounts</a><br/>
                    <a href='' style={{fontSize:"0.9rem"}} className='text-decoration-none ms-2 ps-3 d-block mb-2 mt-2'>eMandates</a>
                </div>
                <div className='col-3 mt-4 ms-5'>
                    <h5 className='fw-normal mb-4'><i class="fa-solid fa-circle-dot"></i> Console</h5>
                    <a href='' style={{fontSize:"0.9rem"}} className='text-decoration-none ms-2 ps-3'>Portfolio</a><br/>
                   <a href='' style={{fontSize:"0.9rem"}} className='text-decoration-none ms-2 ps-3 d-block mb-2 mt-2'> Corporate actions</a>
                   <a href='' style={{fontSize:"0.9rem"}} className='text-decoration-none ms-2 ps-3 d-block'>Funds statement</a>
                    <a href='' style={{fontSize:"0.9rem"}} className='text-decoration-none ms-2 ps-3 d-block mb-2 mt-2'>Reports</a>
                   <a href='' style={{fontSize:"0.9rem"}} className='text-decoration-none ms-2 ps-3'> Profile</a>
                   <a href='' style={{fontSize:"0.9rem"}} className='text-decoration-none ms-2 ps-3 mt-2 d-block'> Segments</a>
                </div>
                <div className='col-4 mt-4 ms-5'>
                    <h5 className='fw-normal mb-4'><i class="fa-solid fa-circle-notch"></i> Coin</h5>
                    <a href='' style={{fontSize:"0.9rem"}} className='text-decoration-none ms-2 ps-3'> Mutual funds</a><br/>
                   <a href='' style={{fontSize:"0.9rem"}} className='text-decoration-none ms-2 ps-3 d-block mb-2 mt-2'>National Pension Scheme (NPS)</a>
                   <a href='' style={{fontSize:"0.9rem"}} className='text-decoration-none ms-2 ps-3 d-block'>Fixed Deposit (FD)</a>
                    <a href='' style={{fontSize:"0.9rem"}} className='text-decoration-none ms-2 ps-3 d-block mb-2 mt-2'>Features on Coin</a>
                   <a href='' style={{fontSize:"0.9rem"}} className='text-decoration-none ms-2 d-block mb-2 ps-3'>Payments and Orders</a>
                   <a href='' style={{fontSize:"0.9rem"}} className='text-decoration-none ms-2 ps-3'>General</a>
                </div>
            </div>
        </div>
    );
}

export default CreateTicket;