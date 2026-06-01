import React from "react";
import './donations.css'; // Import the CSS file for styling

const Donations = () => {
  return (
    <>
        <div className="donations-container"> 
        <h1>We accept Donations.</h1>
        <p>You can donate to Janseva Vishwast Mandal using below Bank Account details.</p>


          <table>
            <tr>
              <td class="label">Organization name:</td>
              <td class="value">JANSEVA VISHWASTA MANDAL</td>
            </tr>
            <tr>
              <td class="label">Bank name:</td>
              <td class="value">Union Bank of India</td>
            </tr>
            <tr>
              <td class="label">Bank branch:</td>
              <td class="value">Madhavnagar</td>
            </tr>
            <tr>
              <td class="label">Account number:</td>
              <td class="value">378102010005521</td>
            </tr>
            <tr>
              <td class="label">IFSC code:</td>
              <td class="value">UBIN0537811</td>
            </tr>
            <tr>
            <td class="label">Bar code:</td>
            <td class="value"><img src="./donations/donations-barcode.png"/></td>              
            </tr>
          </table>
          
        </div>
    </>
  );
};

export default Donations;
