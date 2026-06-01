import React from "react";
import "./Doctors.css";

const Doctors = () => {

  const members = [
    { name: "Dr Vivek Kulkarni", designation: "President", img: "./BoardMembers/president.png" },
    { name: "Dr. Shruti Kulkarni", designation: "Liason Trustee", img: "./BoardMembers/liason-trustee.png" },
    { name: "Dr. Vivek Shiralkar", designation: "Trustee", img: "./BoardMembers/trustee1.png" },

  ];

  return (
      <h2>Doctors Team</h2>

  );
};

export default Doctors;
