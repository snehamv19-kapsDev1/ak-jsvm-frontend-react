import React from "react";
import "./Departments.css";

const Departments = () => {

  const departments = [
    {
      name: "Pediatrics",
      imageUrl: "/departments/pedia.jpg",
    },
    {
      name: "Orthopedics",
      imageUrl: "/departments/ortho.jpg",
    },
    {
      name: "Cardiology",
      imageUrl: "/departments/cardio.jpg",
    },
    {
      name: "Neurology",
      imageUrl: "/departments/neuro.jpg",
    },
    {
      name: "Oncology",
      imageUrl: "/departments/onco.jpg",
    },
    {
      name: "Radiology",
      imageUrl: "/departments/radio.jpg",
    },
    {
      name: "Physical Therapy",
      imageUrl: "/departments/therapy.jpg",
    },
    {
      name: "Dermatology",
      imageUrl: "/departments/derma.jpg",
    },
    {
      name: "ENT",
      imageUrl: "/departments/ent.jpg",
    },
  ];

  return (
    <div className="departments-container">
      <h2>Departments</h2>
      <div className="departments-grid">
        {departments.map((eachDepartment, index) => (
          <div className="departments-card" key={index}>
            <img src={eachDepartment.imageUrl} alt={eachDepartment.name} />
            {/* <h3>{eachDepartment.name}</h3> */}
            {/* <p>Read more</p> */}
            <div className="readmore-button">
                <a href="/readmoredepartments" className="btn btn-readmore">{eachDepartment.name} </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Departments;
