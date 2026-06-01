import React from "react";
import "./BoardMembers.css";
import { Phone, Mail } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { getboardMembers } from "../../services/boardMembersService";
import { useState, useEffect } from "react";

const BoardMembers = () => {
  const navigate = useNavigate();

  // const members = [
  //   { name: "Dr Vivek Kulkarni", designation: "President", img: "./BoardMembers/president.png" },
  //   { name: "Mr.Popatlal Dorle", designation: "Vice President", img: "./BoardMembers/vp.png" },
  //   { name: "Mr. Madhav Vaishampayan", designation: "Secretary", img: "./BoardMembers/secretary.png" },
  //   { name: "Mr. Amol Karandikar", designation: "Treasurer", img: "./BoardMembers/treasurer.png" },
  //   { name: "Dr. Shruti Kulkarni", designation: "Liason Trustee", img: "./BoardMembers/liason-trustee.png" },
  //   { name: "Dr. Vivek Shiralkar", designation: "Trustee", img: "./BoardMembers/trustee1.png" },
  //   { name: "Mrs. Vandana Ogale", designation: "Trustee", img: "./BoardMembers/trustee2.jpg" },
  // ];

  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadBoardMembers() {
      try {
        setLoading(true);

        const data = await getboardMembers();

        // Supports:
        // 1. Direct array response
        // 2. { members: [] } response
        if (Array.isArray(data)) {
          setMembers(data);
        } else if (Array.isArray(data.members)) {
          setMembers(data.members);
        } else {
          setMembers([]);
        }
      } catch (err) {
        console.error("Failed to load board members:", err);
        setError("Failed to load board members");
      } finally {
        setLoading(false);
      }
    }

    loadBoardMembers();
  }, []);

  const handleCardClick = (name) => {
    navigate(`/profile/${encodeURIComponent(name)}`);
  };

  if (loading) {
    return (
      <div className="committee-container">
        <h2>Committee Members</h2>
        <p>Loading...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="committee-container">
        <h2>Committee Members</h2>
        <p>{error}</p>
      </div>
    );
  }

  return (
    <div className="committee-container">
      <h2>Committee Members</h2>

      <div className="committee-grid">
        
        {/* First row: 4 members */}
        <div className="committee-row">
          {members.slice(0, 4).map((member, index) => (
            <div
              className="committee-card"
              key={member.id || index}
              onClick={() => handleCardClick(member.name)}
              style={{ cursor: "pointer" }}
            >
              {/* <div className="profilePage-button">
                <button
                  className="btn btn-profilePage"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleCardClick(member.name);
                  }}
                >
                  {member.designation}
                </button>
              </div> */}

              {/* <img src={member.img} alt={member.name} /> */}

              <img
                src={member.img}
                alt={member.name}
                onError={(e) => {
                  e.target.src = "/default-profile.png";
                }}
              />

              <h3>
                <a
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    handleCardClick(member.name);
                  }}
                >
                  {member.name}
                </a>
              </h3>

              <div className="social-icons">
                {member.phone && (
                  <a
                    href={`tel:${member.phone}`}
                    onClick={(e) => e.stopPropagation()}
                  >
                    <Phone className="w-4 h-4 mr-1" />
                  </a>
                )}

                {member.email && (
                  <a
                    href={`mailto:${member.email}`}
                    onClick={(e) => e.stopPropagation()}
                  >
                    <Mail className="w-4 h-4 mr-1" />
                  </a>
                )}

                {/* Default icons if no data exists */}
                {!member.phone && <Phone className="w-4 h-4 mr-1" />}
                {!member.email && <Mail className="w-4 h-4 mr-1" />}
              </div>
            </div>
          ))}
        </div>

        {/* Second row: 3 members, centered */}
        <div className="committee-row">
          {members.slice(4).map((member, index) => (
            <div
              className="committee-card"
              key={member.id || index + 4}
              onClick={() => handleCardClick(member.name)}
              style={{ cursor: "pointer" }}
            >
              <div className="profilePage-button">
                <button
                  className="btn btn-profilePage"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleCardClick(member.name);
                  }}
                >
                  {member.designation}
                </button>
              </div>

              <img
                src={member.img}
                alt={member.name}
                onError={(e) => {
                  e.target.src = "/default-profile.png";
                }}
              />

              <h3>
                <a
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    handleCardClick(member.name);
                  }}
                >
                  {member.name}
                </a>
              </h3>

              <div className="social-icons">
                {member.phone && (
                  <a
                    href={`tel:${member.phone}`}
                    onClick={(e) => e.stopPropagation()}
                  >
                    <Phone className="w-4 h-4 mr-1" />
                  </a>
                )}

                {member.email && (
                  <a
                    href={`mailto:${member.email}`}
                    onClick={(e) => e.stopPropagation()}
                  >
                    <Mail className="w-4 h-4 mr-1" />
                  </a>
                )}

                {/* Default icons if no data exists */}
                {!member.phone && <Phone className="w-4 h-4 mr-1" />}
                {!member.email && <Mail className="w-4 h-4 mr-1" />}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BoardMembers;