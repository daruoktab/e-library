import React, { useState, useEffect } from "react";
import { FaPen } from "react-icons/fa";
import "../styles/profil.css";
import { Link } from "react-router-dom";
import apiClient from "../utils/api";

const defaultAvatar = new URL("../asset/profil.png", import.meta.url).href;

const mockUser = {
  name: "John Doe",
  email: "john.doe@example.com",
  avatar: defaultAvatar,
};

export default function Profil() {
  const [user, setUser] = useState({});
  const [isEditing, setIsEditing] = useState(false);
  const [notif, setNotif] = useState({ show: false, message: "", type: "" });

  useEffect(() => {
    // Simulate fetching user data
    setUser(mockUser);
  }, []);

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setUser({ ...user, avatar: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUser({ ...user, [name]: value });
  };

  const handleSave = async () => {
    // Simulate saving data to the backend
    console.log("Saving user data:", user);
    // In a real app, you would make an API call here:
    // await apiClient.put("/profile", user);

    setIsEditing(false);
    setNotif({
      show: true,
      message: "Profile updated successfully!",
      type: "success",
    });
    setTimeout(() => setNotif({ show: false }), 3000);
  };

  return (
    <div className="profil-container">
      <div className="profil-card">
        <h2>My Profile</h2>

        <div className="profil-foto-container">
          <img src={user.avatar} alt="Profile Avatar" className="profil-foto" />
          <label htmlFor="upload-foto" className="edit-foto-icon">
            <FaPen />
          </label>
          <input
            id="upload-foto"
            type="file"
            accept="image/*"
            onChange={handleImageUpload}
            style={{ display: "none" }}
          />
        </div>

        <div className="profil-form">
          <label>Full Name</label>
          <div className="input-with-icon">
            <input
              type="text"
              name="name"
              value={user.name || ''}
              disabled={!isEditing}
              onChange={handleChange}
            />
            {!isEditing && <FaPen className="edit-icon" onClick={() => setIsEditing(true)} />}
          </div>

          <label>Email</label>
          <div className="input-with-icon">
            <input
              type="email"
              name="email"
              value={user.email || ''}
              disabled={!isEditing}
              onChange={handleChange}
            />
            {!isEditing && <FaPen className="edit-icon" onClick={() => setIsEditing(true)} />}
          </div>

          <Link to="/ubahPassword">
            <button className="ubah-password-btn">Change Password</button>
          </Link>

          {isEditing && (
            <button className="simpan-btn" onClick={handleSave}>
              Save Changes
            </button>
          )}
        </div>

        {notif.show && (
          <div className={`notif-popup ${notif.type}`}>{notif.message}</div>
        )}
      </div>
    </div>
  );
}
