// import React from "react";
// import './AboutUs.css'; // Import the CSS file for styling

// const WhoWeAre = () => {
//   return (
//     <>
//     <div className="aboutus-container ">
//       <div>
//         <img src='/new-building_border.png' alt="About" />
//       </div>

//       <div >
//         <h1>Who We Are</h1>
//         <p>
//         Janseva Vishwast Mandal, Madhavnagar, is a non-profit healthcare system located in the suburban area of Sangli City.
//         It is a premier healthcare provider dedicated to offering comprehensive medical services with exceptional care. Our
//         expert team of healthcare professionals is committed to delivering
//         personalized treatment, ensuring that every patient receives the highest standard of care.
//         </p>
//         <p>
//           Our facility is equipped with state-of-the-art technology and staffed
//           by highly skilled professionals, all focused on delivering excellent
//           care.
//         </p>
      
//         <p>
//         The multi-speciality charitable hospital was registered in 1974. It is equipped with the most advanced medical facilities. It is staffed 24/7 with experts and dedicated medical officers as well as para-medical personnel. 
//         We provide high quality medical services offered to those in need at nominal rates.
//         </p>
//         <p>
//           Our team of doctors, nurses, and support staff work collaboratively to
//           provide comprehensive medical solutions.
//         </p>
//         <p>
//           We believe in a patient-centered approach, where each individual's
//           needs are addressed with attention and expertise.
//         </p>
//         <p>
//           We are dedicated to making a positive impact on the lives of our
//           patients, providing the care and support they need to achieve their
//           best health.
//         </p>
//       </div>
//     </div>    
//     </>
//   );
// };

// export default WhoWeAre;

import React, { useState } from "react";
import './AboutUs.css'; // Import the CSS file for styling

const WhoWeAre = () => {
  const initialContent = {
    title: "Who We Are",
    paragraphs: [
      "Janseva Vishwast Mandal, Madhavnagar, is a non-profit healthcare system located in the suburban area of Sangli City. It is a premier healthcare provider dedicated to offering comprehensive medical services with exceptional care. Our expert team of healthcare professionals is committed to delivering personalized treatment, ensuring that every patient receives the highest standard of care.",
      "Our facility is equipped with state-of-the-art technology and staffed by highly skilled professionals, all focused on delivering excellent care.",
      "The multi-speciality charitable hospital was registered in 1974. It is equipped with the most advanced medical facilities. It is staffed 24/7 with experts and dedicated medical officers as well as para-medical personnel. We provide high quality medical services offered to those in need at nominal rates.",
      "Our team of doctors, nurses, and support staff work collaboratively to provide comprehensive medical solutions.",
      "We believe in a patient-centered approach, where each individual's needs are addressed with attention and expertise.",
      "We are dedicated to making a positive impact on the lives of our patients, providing the care and support they need to achieve their best health."
    ]
  };

  const [content, setContent] = useState(initialContent);
  const [editMode, setEditMode] = useState(false);
  const [backupContent, setBackupContent] = useState(initialContent);

  // Update title inline
  const handleTitleInput = (e) => {
    setContent({ ...content, title: e.currentTarget.textContent });
  };

  // Update paragraph inline
  const handleParagraphInput = (index, e) => {
    const updatedParagraphs = [...content.paragraphs];
    updatedParagraphs[index] = e.currentTarget.textContent;
    setContent({ ...content, paragraphs: updatedParagraphs });
  };

  const handleEdit = () => {
    setBackupContent(content); // Save current content before editing
    setEditMode(true);
  };

  const handleCancel = () => {
    setContent(backupContent); // Restore previous content
    setEditMode(false);
  };

  const handleSave = () => {
    // Here you could also send `content` to backend
    setEditMode(false);
  };

  return (
    <div className="aboutus-container">
      <div>
        <img src="/new-building_border.png" alt="About" />
      </div>

      <div>
        {/* Editable Title */}
        <h1
          contentEditable={editMode}
          suppressContentEditableWarning={true}
          onInput={handleTitleInput}
          style={editMode ? { cursor: "text" } : {}}
        >
          {content.title}
        </h1>

        {/* Editable Paragraphs */}
        {content.paragraphs.map((p, index) => (
          <p
            key={index}
            contentEditable={editMode}
            suppressContentEditableWarning={true}
            onInput={(e) => handleParagraphInput(index, e)}
            style={editMode ? { cursor: "text" } : {}}
          >
            {p}
          </p>
        ))}

        {/* Action buttons */}
        {editMode ? (
          <div className="edit-actions">
            <button onClick={handleSave} className="save-btn">Save</button>
            <button onClick={handleCancel} className="cancel-btn">Cancel</button>
          </div>
        ) : (
          <button onClick={handleEdit} className="edit-btn">Edit</button>
        )}
      </div>
    </div>
  );
};

export default WhoWeAre;
