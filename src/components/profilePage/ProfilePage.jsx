import React from "react";
import "./ProfilePage.css";
import { useParams } from "react-router-dom";

const ProfilePage = () => {
  
  const { name } = useParams(); // Get name from URL

  return (
    <div style={{ padding: "20px" }}>
      <h1>Profile Page</h1>
      <p>Showing details for: <strong>{decodeURIComponent(name)}</strong></p>

      {/* Example extra details */}
      <div style={{ marginTop: "20px" }}>
        <p>This is where more information about {decodeURIComponent(name)} will appear.</p>
      </div>
    </div>
  );
};

export default ProfilePage;
