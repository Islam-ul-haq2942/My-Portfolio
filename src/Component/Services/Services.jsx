import React from "react";
import "./Services.css"; 
import Capture from '/Capture.PNG'
import capture1 from '/capture1.PNG'
import Capture2 from '/Capture2.PNG'
import Capture3 from '/Capture3.PNG'


const Services = () => {
  return (
    <div className="services">
      <h4 className="subtitle">MY SERVICES</h4>
      <h2 className="title">Interactive Services Offered Me</h2>

      
      <div className="card-container">
        <div className="card">
          <img src={Capture} alt="Web Design" />
          <div className="overlay">
            <h3>Web Design</h3>
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
          </div>
        </div>

        <div className="card">
          <img src={capture1} alt="Web Development" />
          <div className="overlay">
            <h3>Web Development</h3>
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
          </div>
        </div>

        <div className="card">
          <img src={Capture2} alt="Photography" />
          <div className="overlay">
            <h3>Photography</h3>
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
          </div>
        </div>
        <br />

        <div className="card">
          <img src={Capture3} alt="Live Support" />
          <div className="overlay">
            <h3>Live Support</h3>
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
          </div>
        </div>

        <div className="card">
          <img src={Capture2} alt="Content Writing" />
          <div className="overlay">
            <h3>Content Writing</h3>
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
          </div>
        </div>

        <div className="card">
          <img src={Capture3} alt="Timely Deliverables" />
          <div className="overlay">
            <h3>Timely Deliverables</h3>
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
          </div>
        </div>
      </div>


    </div>
  );
};

export default Services;
